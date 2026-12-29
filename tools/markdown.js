// Reads a chapter written in Markdown, once in English and once in Icelandic:
// learning-guide/src/text/chapter-0.en.md and chapter-0.is.md.
//
// The Icelandic file holds the code. The English file only has <<code>> there.
// <<demo: name>> shows a small picture from learning-guide/src/demos.js.
// <<live: name>> is an interactive example from learning-guide/src/live.js.
// <<reading: name>> ... <<end>> is what the reader sees until that example works.

// Chapters 1-8 only have an Icelandic Markdown file. It can also contain:
// Kóði (file): + a code block. The page shows the real file, not the copy here.
// [Mynd: file] + Myndatexti: ..., [Gagnvirk æfing: name] and - Stilling „...“: values.

const codeNames = { html: "xml", css: "css", js: "javascript", text: "plaintext" };

// One Markdown file -> a flat list of parts
function parse(text) {
  const lines = text.split("\n");
  const parts = [];
  let simplified = false;
  let file;
  const cells = (line) => line.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    let m;
    // Collects the lines that follow and belong to the same part
    const collect = (pattern) => {
      const found = [];
      while (i < lines.length && pattern.test(lines[i])) found.push(lines[i++]);
      i--;
      return found;
    };
    if (!line.trim() || (/^<!-- /.test(line) && !/^<!-- id: /.test(line))) continue;
    if ((m = line.match(/^<!-- id: (\S+) -->$/))) parts.push({ kind: "id", id: m[1] });
    else if ((m = line.match(/^<<demo: (\S+)>>$/))) parts.push({ kind: "demo", name: m[1] });
    else if ((m = line.match(/^<<(live|reading|caption): (.+)>>$/))) parts.push({ kind: m[1], name: m[2] });
    else if (line === "<<end>>") parts.push({ kind: "end" });
    else if (line === "<<code>>") parts.push({ kind: "code" });
    else if ((m = line.match(/^```(\w+)$/))) {
      if (!codeNames[m[1]]) throw new Error(`Unknown code language: ${m[1]}`);
      const end = lines.indexOf("```", i + 1);
      if (end < 0) throw new Error(`Code block without an end, line ${i + 1}`);
      parts.push({ kind: "code", sample: lines.slice(i + 1, end).join("\n"), language: codeNames[m[1]], name: m[1], simplified });
      i = end;
    } else if ((m = line.match(/^(#{1,3}) (?:(\d+)\. )?(.+)$/))) {
      simplified = false;
      parts.push({ kind: "heading", level: m[1].length, number: m[2], text: m[3] });
    } else if (/^(Einfaldað dæmi|Simplified example)$/.test(line)) simplified = true;
    else if ((m = line.match(/^Kóði \((.+)\):$/))) file = m[1];
    else if (line === "```") {
      const end = lines.indexOf("```", i + 1);
      const sample = lines.slice(i + 1, end).join("\n");
      parts.push(file ? { kind: "file", file, sample } : { kind: "tree", sample });
      file = undefined;
      i = end;
    } else if ((m = line.match(/^\[Mynd: (.+)\]$/))) {
      // Pictures that follow each other are shown together.
      if (parts.at(-1)?.kind !== "images") parts.push({ kind: "images", images: [] });
      parts.at(-1).images.push({ file: m[1] });
    } else if ((m = line.match(/^Myndatexti: (.+)$/))) parts.at(-1).images.at(-1).caption = m[1];
    else if ((m = line.match(/^\[Gagnvirk æfing: (.+)\]$/))) parts.push({ kind: "experiment", name: m[1], settings: [] });
    else if ((m = line.match(/^- Stilling „(.+)“(?:: (.+)| \(sleði\))$/))) parts.at(-1).settings.push({ label: m[1], values: m[2] });
    else if (/^- .+ \(https:\S+\)$/.test(line)) parts.push({ kind: "links", links: collect(/^- /).map((l) => l.match(/^- (.+) \((https:\S+)\)$/).slice(1)) });
    else if (/^- /.test(line)) parts.push({ kind: "list", items: collect(/^- /).map((l) => l.slice(2)) });
    else if ((m = line.match(/^(\d+)\. /))) parts.push({ kind: "steps", start: m[1], items: collect(/^\d+\. /).map((l) => l.replace(/^\d+\. /, "")) });
    else if (/^\|/.test(line)) {
      const [head, , ...rows] = collect(/^\|/).map(cells);
      parts.push({ kind: "table", head, rows });
    } else if (/^>/.test(line)) parts.push({ kind: "quote", items: collect(/^>/).map((l) => l.replace(/^> ?/, "")).filter(Boolean) });
    else if ((m = line.match(/^\*\*(?:Svar|Answer)\*\* · (.+)$/))) parts.push({ kind: "answer", text: m[1] });
    else if ((m = line.match(/^\[([^\]]+)\]\((https:[^)]+)\)$/))) parts.push({ kind: "link", name: m[1], url: m[2] });
    else parts.push({ kind: "text", text: line });
  }
  return parts;
}

// Returns { title, start, sections } for one chapter. The two languages can have
// different texts, but they must have the same sections with the same ids.
export function readChapter(name, enText, isText) {
  const [en, is] = [split(name, parse(enText)), split(name, parse(isText))];
  const ids = (chapter) => chapter.sections.map((s) => s.id).join();
  if (ids(en) !== ids(is)) throw new Error(`${name}: the languages do not have the same sections`);
  const sections = is.sections.map((s, i) => {
    // The English file only marks where the code belongs.
    const codes = s.parts.filter((part) => part.kind === "code");
    const english = en.sections[i].parts.map((part) => (part.kind === "code" ? codes.shift() : part));
    if (codes.length || english.includes(undefined)) throw new Error(`${name} ${s.id}: the languages do not have the same number of code examples`);
    return { id: s.id, type: "markdown", title: [en.sections[i].title, s.title], parts: { en: english, is: s.parts } };
  });
  return { title: [en.title, is.title], start: { en: en.start, is: is.start }, sections };
}

// Adds the Icelandic Markdown to a chapter whose English text is in the .js files.
// Returns { title, start, sections }. A section without English has no "old".
export function addIcelandic(name, text, oldSections) {
  const is = split(name, parse(text));
  const left = new Map(oldSections.map((s) => [s.id, s]));
  const sections = is.sections.map((s) => {
    const old = left.get(s.id);
    left.delete(s.id);
    // The real code examples, in the same order as in the text
    const sources = old ? [...(old.code ?? []), ...(old.tailwind ? [old.tailwind, old.bootstrap, ...(old.extra ?? [])] : []), ...(old.blocks ?? []).flatMap((b) => b.code ?? [])] : [];
    for (const part of s.parts) {
      if (part.kind === "file") {
        part.source = sources.shift();
        const real = part.source?.shell ? "Terminal" : part.source?.[0];
        if (real !== part.file) throw new Error(`${name} ${s.id}: the text shows ${part.file}, but the project example is ${real}`);
      }
      // The first column holds pieces of code.
      if (part.kind === "table" && part.head[0] === "Hluti") part.rows.forEach((r) => { if (!r[0].includes("`")) r[0] = `\`${r[0]}\``; });
    }
    if (sources.length) throw new Error(`${name} ${s.id}: ${sources.length} code examples are missing in the text`);
    return { id: s.id, type: "mixed", title: [old ? [].concat(old.title)[0] : s.title, s.title], old, parts: s.parts };
  });
  return { title: is.title, start: is.start, sections: [...sections, ...left.values()] };
}

function split(name, [title, ...rest]) {
  if (title.level !== 1) throw new Error(`${name}: must begin with "# number. title"`);
  const start = [], sections = [];
  for (const part of rest) {
    if (part.kind === "id") sections.push({ id: part.id, parts: [] });
    else if (!sections.length) start.push(part);
    else if (part.level === 2) sections.at(-1).title = part.text;
    else sections.at(-1).parts.push(part);
  }
  for (const s of sections) if (!s.title) throw new Error(`${name}: ${s.id} has no title`);
  return { title: title.text, start, sections };
}
