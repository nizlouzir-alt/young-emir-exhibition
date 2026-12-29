// Builds the learning guide: node build-guide.js
// Reads the texts in learning-guide/src/ and copies the code examples straight
// from the real source files, so the guide always shows the real code.
// "node build-guide.js --check" writes nothing, but fails if a page is out of date.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { gzipSync } from "node:zlib";
import path from "node:path";
import vm from "node:vm";
import hljs from "highlight.js";
import glossary from "../learning-guide/src/glossary.js";
import demos from "../learning-guide/src/demos.js";
import live from "../learning-guide/src/live.js";
import moreLive from "../learning-guide/src/live-chapters.js";
import pictures from "../learning-guide/src/pictures.js";
import { addIcelandic } from "./markdown.js";

const root = path.resolve(import.meta.dirname, "..");
const guide = path.join(root, "learning-guide");
const read = (file) => readFileSync(path.join(root, file), "utf8");

// ---------- Text helpers ----------
export const escape = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// `code` between backticks becomes <code>.
// **word** is bold. *word* is a foreign word and becomes <i>. {{key|word}} opens an explanation.
const inline = (s) => escape(s).split(/(`[^`]+`)/).map((part) => (part.startsWith("`") ? `<code>${part.slice(1, -1)}</code>`
  : part.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/\*([^*]+)\*/g, '<i lang="en">$1</i>').replace(/\{\{(\w+)\|([^}]+)\}\}/g, (_, key, word) => wordButton(key, word)))).join("");
// A text is [English, Icelandic]. A plain string is the same in both.
// While "only" is set, just that language is written.
let only;
const inOnly = (language, render) => { only = language; try { return render(); } finally { only = undefined; } };
const t = (text) =>
  only ? inline(Array.isArray(text) ? text[only === "is" ? 1 : 0] : text) : Array.isArray(text)
    ? `<span class="is" lang="is">${inline(text[1])}</span><span class="en" lang="en">${inline(text[0])}</span>`
    : inline(text);
// The words from glossary.js that have been used, so their boxes can be added to the page.
const usedWords = new Set();
function wordButton(key, word) {
  if (!glossary[key]) throw new Error(`"${key}" is missing in learning-guide/src/glossary.js`);
  usedWords.add(key);
  return `<button type="button" class="term" popovertarget="term-${key}">${word}</button>`;
}
const wordBox = (key) => {
  const [name, explanation, lesson] = glossary[key];
  if (!concepts.has(lesson)) throw new Error(`Glossary "${key}": unknown lesson ${lesson}`);
  return `<div class="term-box" id="term-${key}" popover><p><strong>${t(name)}</strong></p>${p(explanation)}<p><a href="${concepts.get(lesson).page}#${lesson}">${t(["Read more", "Lesa meira"])}</a></p><button type="button" popovertarget="term-${key}" popovertargetaction="hide">${t(["Close", "Loka"])}</button></div>`;
};
const p = (text) => `<p>${t(text)}</p>`;
const clean = (s) => s.replace(/`|\*\*/g, "").replace(/\{\{\w+\|([^}]+)\}\}/g, "$1").replace(/\*([^*\n]+)\*/g, "$1");
const plain = (text) => (Array.isArray(text) ? text : [text, text]).map(clean);

// ---------- Code examples ----------
// Copies the lines from the one containing "from" to the one containing "to".
function snippet([file, from, to = from]) {
  const lines = read(file).split("\n");
  const start = lines.findIndex((line) => line.includes(from));
  const end = lines.findIndex((line, i) => i >= start && (to instanceof RegExp ? to.test(line) : line.includes(to)));
  if (start < 0 || end < 0) throw new Error(`Code example not found in ${file}: ${from} ... ${to}`);
  const part = lines.slice(start, end + 1);
  const indent = Math.min(...part.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length));
  return part.map((l) => l.slice(indent)).join("\n");
}
const languages = { ".html": "xml", ".css": "css", ".scss": "scss", ".js": "javascript", ".json": "json", ".yml": "yaml" };
const framework = (file) => (file.startsWith("emir-tailwind") ? "Tailwind" : file.startsWith("emir-bootstrap") ? "Bootstrap" : "");

// Marks words in finished, coloured code. Tags are skipped, and a word only
// counts when it stands alone: "p-6" is not marked inside "gap-6".
function markWords(html, words, found) {
  if (!words.length) return html;
  const safe = [...words].sort((a, b) => b.length - a.length).map((w) => escape(w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const pattern = new RegExp(`(?<![\\w:$@-])(?:${safe.join("|")})(?![\\w-]|:\\w)`, "g");
  return html.split(/(<[^>]*>)/).map((part) => (part.startsWith("<") ? part : part.replace(pattern, (w) => (found.add(w), `<mark>${w}</mark>`)))).join("");
}

const codeText = (source) => source.shell ?? source.sample ?? snippet(source);

function code(source, words = [], found = new Set()) {
  // {shell: "..."} is a command to type and {sample: "..."} is a small example
  // written for beginners. Everything else is copied from a real file.
  const isShell = Boolean(source.shell);
  const text = codeText(source);
  const name = isShell ? "Terminal" : source.sample ? "Example" : source[0];
  const simplified = ["Simplified example", "Einfaldað dæmi"];
  const label = source.label ? t(source.label) : source.sample ? t(simplified) : escape(name);
  const language = isShell ? "bash" : source.sample ? source.language : (languages[path.extname(source[0])] ?? "bash");
  const tag = isShell ? "" : framework(name);
  return `<div class="code">
<div class="code-bar">${tag ? `<span class="tag ${tag.toLowerCase()}">${tag}</span>` : ""}<span class="file">${label}</span><button type="button" data-copy>${t(["Copy", "Afrita"])}</button></div>
<pre role="group" tabindex="0" aria-label="${escape(name)}"><code>${markWords(hljs.highlight(text, { language }).value, words, found)}</code></pre>
</div>`;
}

// ---------- Page parts ----------
// guide-previews.js takes the screenshots and saves their sizes.
const sizes = JSON.parse(read("learning-guide/src/previews.json"));
const image = ({ file, alt }) => {
  const { width, height } = sizes[file];
  return `<img class="preview" src="assets/${file}" alt="${escape(alt)}" width="${width}" height="${height}" loading="lazy">`;
};
const link = ([name, url]) => `<li><a href="${url}">${escape(name)}</a></li>`;
const fold = (title, body) => `<details><summary>${t(title)}</summary><div class="fold">${body}</div></details>`;
const L = {
  icelandic: ["In Icelandic", "Á íslensku"],
  purpose: ["Purpose", "Tilgangur"],
  how: ["How it works", "Hvernig það virkar"],
  where: ["Where in this project", "Hvar í verkefninu"],
  example: ["Practical example", "Dæmi úr verkefninu"],
  explain: ["The code explained", "Kóðinn útskýrður"],
  definition: ["Definition", "Skilgreining"],
  more: ["Mistakes, best practices and related concepts", "Algeng mistök, góðar venjur og tengd hugtök"],
  mistakes: ["Common mistake", "Algeng mistök"],
  best: ["Best practice", "Góð venja"],
  related: ["Related concepts", "Tengd hugtök"],
  docs: ["Official documentation", "Opinber skjöl"],
};

let chapters;
let facts;
let shown;
const concepts = new Map();

const block = {
  text: (b) => b.text.map(p).join("\n"),
  list: (b) => `<ul>${b.items.map((i) => `<li>${t(i)}</li>`).join("")}</ul>`,
  code: (b) => b.code.map((c) => code(c)).join("\n"),
  // Two lists or code examples side by side
  columns: (b) => `<div class="columns">${b.columns.map((c) => `<div><h3>${t(c.title)}</h3><ul>${c.items.map((i) => `<li>${t(i)}</li>`).join("")}</ul></div>`).join("")}</div>`,
  html: (b) => b.html,
  heading: (b) => `<h3>${t(b.heading)}</h3>`,
  see: (b) => visual(b.see),
  quiz: (b) => quiz(b.quiz),
  question: (b) => `<h3>${t(b.question.question)}</h3>${b.question.answer ? p(b.question.answer) : `<p class="translation">${t(["Not written yet.", "Óskrifað enn."])}</p>`}`,
  table: (b) => `<div class="table" role="region" tabindex="0" aria-label="${escape(plain(b.caption)[0])}"><table><caption>${t(b.caption)}</caption><thead><tr>${b.head.map((h) => `<th scope="col">${t(h)}</th>`).join("")}</tr></thead><tbody>${b.rows
    .map((r) => `<tr><th scope="row">${t(r[0])}</th>${r.slice(1).map((c) => `<td>${typeof c === "object" && c.kind ? `<span class="kind ${c.kind}">${t(c.label)}</span>` : t(c)}</td>`).join("")}</tr>`)
    .join("")}</tbody></table></div>`,
};

// ---------- The box that says and shows what is being explained ----------
const figcaption = (text) => (text ? `<figcaption>${t(text)}</figcaption>` : "");
function visual(show) {
  let body = "";
  if (show.demo) body = `<figure class="demo"><div class="demo-area" lang="is">${show.demo}</div><figcaption>${t(show.caption)}</figcaption></figure>`;
  if (show.images) body = `<div class="shown-images">${show.images.map(([file, alt, text]) => `<figure${sizes[file].width < 500 ? ' class="narrow"' : ""}>${image({ file, alt })}${figcaption(text)}</figure>`).join("")}</div>`;
  if (show.flow) body = `<ol class="flow${show.arrows === false ? " no-arrows" : ""}">${show.flow.map((step) => `<li>${t(step)}</li>`).join("")}</ol>`;
  if (show.tree) body = `<pre class="tree" role="group" tabindex="0" aria-label="emir-project">${t(show.tree)}</pre>`;
  if (show.swatches) {
    const colours = [...read("emir-tailwind/src/input.css").matchAll(/--color-([a-z]+): (#[0-9a-f]{6});/g)];
    body = `<ul class="swatches">${colours.map(([, name, hex]) => `<li><span style="background:${hex}"></span>${name}<br><code>${hex}</code></li>`).join("")}</ul>`;
  }
  return body;
}

function shownBox({ about, show }) {
  return `<div class="shown"><h3>${t(["What is being explained?", "Hvað er verið að útskýra?"])}</h3>${p(about)}${visual(show)}</div>`;
}

function concept(s) {
  const info = shown[s.id];
  if (!info) throw new Error(`${s.id} is missing in learning-guide/src/shown.js`);
  const found = new Set();
  const examples = s.code.map((c) => code(c, info.mark, found)).join("\n");
  const missing = info.mark.filter((w) => !found.has(escape(w)));
  if (missing.length) throw new Error(`${s.id}: not found in the code: ${missing.join(", ")}`);
  const related = s.related.map((id) => {
    const target = concepts.get(id);
    if (!target) throw new Error(`${s.id}: unknown related concept ${id}`);
    return `<li><a href="${target.page}#${id}">${t(target.title)}</a></li>`;
  });
  return `${s.icelandic ? `<p class="translation"><strong>${t(L.icelandic)}:</strong> <span lang="is">${escape(s.icelandic)}</span></p>` : ""}
${shownBox(info)}
<h3>${t(L.definition)}</h3>
<p class="lead">${t(s.definition)}</p>
<dl><dt>${t(L.purpose)}</dt><dd>${t(s.purpose)}</dd><dt>${t(L.how)}</dt><dd>${t(s.how)}</dd><dt>${t(L.where)}</dt><dd>${t(s.where)}</dd></dl>
<h3>${t(L.example)}</h3>
<p class="hint"><mark>${t(["Marked", "Merkt"])}</mark> ${t(["in the code: the part this explanation is about.", "í kóðanum: það sem útskýringin fjallar um."])}</p>
${examples}
<h3>${t(L.explain)}</h3>
${p(s.explain)}
${fold(L.more, `<h4>${t(L.mistakes)}</h4>${p(s.mistake)}<h4>${t(L.best)}</h4>${p(s.best)}<h4>${t(L.related)}</h4><ul>${related.join("")}</ul>`)}
<p class="docs"><strong>${t(L.docs)}:</strong></p><ul class="docs">${s.docs.map(link).join("")}</ul>`;
}

// ---------- The fixed template for a lesson: always these ten steps ----------
const STEPS = [
  ["What is it?", "Hvað er þetta?"],
  ["What is it like?", "Hverju líkist það?"],
  ["Why do we need it?", "Af hverju þurfum við þetta?"],
  ["See it", "Sjáðu það"],
  ["The code", "Kóðinn"],
  ["The code, piece by piece", "Kóðinn, bút fyrir bút"],
  ["What if you change it?", "Hvað gerist ef þú breytir þessu?"],
  ["Common mistake", "Algeng mistök"],
  ["Remember this", "Mundu þetta"],
  ["Read more", "Lestu meira"],
];
const partList = (parts, name) => `<dl class="parts">${parts.map(([piece, text]) => `<div><dt>${name(piece)}</dt><dd>${t(text)}</dd></div>`).join("")}</dl>`;

function lesson(s) {
  const need = ["what", "like", "why", "see", "code", "parts", "change", "mistake", "remember", "related", "docs"].filter((key) => !s[key]);
  if (need.length) throw new Error(`${s.id}: missing in the lesson: ${need.join(", ")}`);
  // Every explained piece must exist in the code above it.
  const all = s.code.map(codeText).join("\n");
  for (const [piece] of s.parts) if (!piece.split("…").every((bit) => all.includes(bit))) throw new Error(`${s.id}: "${piece}" is not in the code`);
  const related = s.related.map((id) => {
    if (!concepts.has(id)) throw new Error(`${s.id}: unknown related concept ${id}`);
    return `<li><a href="${concepts.get(id).page}#${id}">${t(concepts.get(id).title)}</a></li>`;
  });
  const bodies = [
    s.what.map(p).join(""), p(s.like), p(s.why), visual(s.see), s.code.map((c) => code(c)).join("\n"),
    partList(s.parts, (piece) => `<code>${escape(piece)}</code>`), s.change.map(p).join(""), p(s.mistake),
    `<p class="remember">${t(s.remember)}</p>`, `<ul>${related.join("")}${s.docs.map(link).join("")}</ul>`,
  ];
  return `<div class="lesson">${bodies.map((body, i) => `<h3><span class="step">${i + 1}</span> ${t(STEPS[i])}</h3>\n${body}`).join("\n")}</div>`;
}

// ---------- The fixed template for an exercise ----------
function exercise(s) {
  const need = ["goal", "parts", "steps", "notice", "why", "test"].filter((key) => !s[key]);
  if (need.length) throw new Error(`${s.id}: missing in the exercise: ${need.join(", ")}`);
  const list = (items) => items.map((i) => `<li>${t(i)}</li>`).join("");
  const bodies = [
    [["What do you practise here?", "Hvað æfir þú hér?"], s.goal.map(p).join("")],
    [["What is what on the screen?", "Hvað er hvað á skjánum?"], partList(s.parts, t)],
    [["Do this", "Gerðu þetta"], `<ol class="steps">${list(s.steps)}</ol>\n<div class="experiment" data-experiment="${s.experiment}"><noscript><p>JavaScript is needed for the experiments. / Æfingarnar þurfa JavaScript.</p></noscript></div>`],
    [["What should you notice?", "Hverju áttu að taka eftir?"], `<ul>${list(s.notice)}</ul>`],
    [["Why did it happen?", "Af hverju gerðist þetta?"], s.why.map(p).join("")],
    [["Test yourself", "Prófaðu þig"], quiz([s.test])],
  ];
  return `<div class="lesson">${bodies.map(([title, body], i) => `<h3><span class="step">${i + 1}</span> ${t(title)}</h3>\n${body}`).join("\n")}</div>`;
}

// ---------- Chapters written in Markdown ----------
const labels = { html: "HTML", css: "CSS", js: "JavaScript" };
const codeLabel = ({ name, simplified }) => {
  const end = labels[name] ? ` · ${labels[name]}` : "";
  return simplified ? [`Simplified example${end}`, `Einfaldað dæmi${end}`] : labels[name] ?? ["Example", "Dæmi"];
};
const answer = (text) => `<details><summary>${t(["Show the answer", "Sýna svarið"])}</summary><div class="fold">${p(text)}</div></details>`;
const kinds = { Mælt: "measured", Skjalfest: "documented", Mat: "opinion" };
const badge = (text) => (kinds[text] ? `<span class="kind ${kinds[text]}">${text}</span>` : t(text));
const part = {
  heading: (b) => b.level === 2 ? `<h2>${t(b.text)}</h2>` : `<h3>${b.number ? `<span class="step">${b.number}</span> ` : ""}<span>${t(b.text)}</span></h3>`,
  text: (b) => p(b.text),
  list: (b) => `<ul>${b.items.map((i) => `<li>${t(i)}</li>`).join("")}</ul>`,
  steps: (b) => `<ol class="steps"${b.start === "1" ? "" : ` start="${b.start}"`}>${b.items.map((i) => `<li>${t(i)}</li>`).join("")}</ol>`,
  quote: (b) => `<blockquote class="demo-card">${b.items.map(p).join("")}</blockquote>`,
  table: (b, title, language, caption) => {
    const table = `<table>${caption ? `<caption>${t(caption)}</caption>` : ""}<thead><tr>${b.head.map((h) => `<th scope="col">${t(h)}</th>`).join("")}</tr></thead><tbody>${b.rows.map(([first, ...rest]) => `<tr><th scope="row">${badge(first)}</th>${rest.map((c) => `<td>${badge(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    // A table with many columns can be scrolled sideways on a phone.
    return b.head.length > 3 || (only && b.head.length > 2) ? `<div class="table${b.head.length > 3 ? "" : " small"}" role="region" tabindex="0" aria-label="${escape(caption ?? title)}">${table}</div>` : `<div class="table small">${table}</div>`;
  },
  code: (b) => code({ sample: b.sample, language: b.language, label: codeLabel(b) }),
  demo: (b) => {
    if (!demos[b.name]) throw new Error(`"${b.name}" is missing in learning-guide/src/demos.js`);
    return visual(demos[b.name]);
  },
  // The words on the Icelandic button change when the answer is open.
  answer: (b, title, language) => language === "en" ? answer(b.text) : `<details class="answer"><summary><span class="when-closed">Sýna svar</span><span class="when-open">Fela svar</span></summary><div class="fold">${p(b.text)}</div></details>`,
  live: (b) => {
    const example = live({ paddings: bootstrapPaddings() })[b.name] ?? moreLive({ facts, snippet, escape, inline, sizes, pictures, chapters })[b.name]?.();
    if (!example) throw new Error(`"${b.name}" is missing in learning-guide/src/live.js`);
    return example;
  },
  reading: (b) => `<div data-reading="${b.name}">`,
  end: () => "</div>",
  file: (b, title, language, _, words = []) => {
    const html = code(b.source, words);
    const lines = codeText(b.source).split("\n").length;
    return lines > 30 ? `<details class="long"><summary>Sýna allan kóðann úr <code>${escape(b.file)}</code> (${lines} línur)</summary>${html}</details>` : html;
  },
  // Both versions of one part. js/examples.js adds buttons to choose between them.
  versions: (b) => `<div class="versions" data-versions>${["Tailwind", "Bootstrap"].map((name) => `<div data-version="${name}">${b.files.filter((f) => framework(f.file) === name).map((f) => part.file(f)).join("\n")}</div>`).join("\n")}</div>`,
  tree: (b) => visual({ tree: b.sample }),
  images: (b) => visual({ images: b.images.map(({ file, caption: text }) => {
    if (!pictures[file]) throw new Error(`${file} is missing in learning-guide/src/pictures.js`);
    return [file, pictures[file], text];
  }) }),
  links: (b) => `<ul class="docs">${b.links.map(link).join("")}</ul>`,
  experiment: (b) => `<div class="experiment" data-experiment="${b.name}">${experimentTable(b)}</div>`,
  link: (b) => `<p><a href="${b.url}">${escape(b.name)}</a></p>`,
};

// The choices in an exercise, as a table for readers without JavaScript. The
// settings in the text must be the same as in js/playground-data.js.
const playground = vm.runInNewContext(`${read("learning-guide/js/playground-data.js")};({ experiments, breakpoints })`);
function experimentTable({ name, settings }) {
  const table = (caption, head, rows) => `<div class="table small"><table><caption>${escape(caption)}</caption><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(([first, ...rest]) => `<tr><th scope="row">${escape(first)}</th>${rest.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const note = "<p>Æfingin sjálf þarf JavaScript. Hér sérðu valkostina í töflu.</p>";
  if (name === "breakpoints") {
    const { Tailwind, Bootstrap } = playground.breakpoints;
    return note + table("Sjálfgefin mörk rammanna", ["Þrep", "Tailwind", "Bootstrap"], ["sm", "md", "lg", "xl"].map((k) => [k, `${Tailwind[k]} px`, `${Bootstrap[k]} px`]));
  }
  const experiment = playground.experiments[name];
  const shown = (choice) => experiment.project ? choice[0].replace(/^(bg|text)-/, "") : Object.values(choice[2]).map((v) => (/^[\d.]+rem$/.test(v) ? `${v} (${parseFloat(v) * 16} px)` : v))[0];
  const real = experiment.controls.map((c) => `${c.label[1]}: ${c.choices.map(shown).join(", ")}`).join("\n");
  const text = settings.map((s) => `${s.label}: ${s.values}`).join("\n");
  if (real !== text) throw new Error(`Exercise ${name}: the settings in the text and in playground-data.js differ:\n${text}\n${real}`);
  return note + experiment.controls.map((c) => table(c.label[1], ["Gildi", "Tailwind", "Bootstrap", "CSS"], c.choices.map((x) => [shown(x), `<code>${escape(x[0])}</code>`,
    x[1] ? `<code>${x[1]}</code>` : `Enginn samsvarandi klasi í þessum kvarða${x[3] ? `. Viðbót verkefnisins: <code>${x[3]}</code>` : ""}`, `<code>${Object.entries(x[2]).map((e) => e.join(": ")).join("; ")}</code>`]))).join("");
}

// A concept has ten numbered steps and an exercise six. The headings can differ.
function checkSteps(id, parts) {
  const numbers = parts.filter((b) => b.kind === "heading" && b.number).map((b) => b.number).join();
  const allowed = [0, 3, 6, 10].map((n) => Array.from({ length: n }, (_, i) => i + 1).join());
  if (!allowed.includes(numbers)) throw new Error(`${id}: the steps are numbered ${numbers}`);
  return numbers;
}
function checkTemplate(id, parts) {
  const numbers = checkSteps(id, parts);
  if (!numbers.endsWith("10")) return;
  // Every piece that is explained in step 6 must exist in the code in step 5.
  const all = parts.filter((b) => b.kind === "code").map((b) => b.sample).join("\n");
  const from = parts.findIndex((b) => b.number === "6"), to = parts.findIndex((b) => b.number === "7");
  for (const b of parts.slice(from, to).filter((x) => x.kind === "table")) for (const [first] of b.rows) {
    const piece = clean(first);
    if (!piece.split(/[… ]+/).every((bit) => all.includes(bit))) throw new Error(`${id}: "${piece}" is not in the code`);
  }
}
function renderParts(parts, title, language) {
  let caption;
  return parts.map((b) => {
    if (b.kind === "caption") { caption = b.name; return ""; }
    const html = part[b.kind](b, title, language, caption);
    if (b.kind === "table") caption = undefined;
    return html;
  }).join("\n");
}
// The two languages are separate texts. Only one of them is shown.
const inLanguages = (render) => ["is", "en"].map((l) => `<div class="${l}" lang="${l}">${render(l, l === "en" ? 0 : 1)}</div>`).join("\n");
function markdown(s) {
  return `<div class="lesson">${inLanguages((l, i) => {
    checkTemplate(`${s.id} (${l})`, s.parts[l]);
    return renderParts(s.parts[l], s.title[i], l);
  })}</div>`;
}

// Chapters 1-8: the Icelandic text is Markdown and the English text is in the .js files.
function mixed(s) {
  checkSteps(s.id, s.parts);
  // Pieces explained in step 6 are marked in the code in step 5.
  const from = s.parts.findIndex((b) => b.number === "6");
  const words = from < 0 ? [] : (s.parts.slice(from).find((b) => b.kind === "table")?.rows ?? []).map(([first]) => first.replaceAll("`", ""));
  const found = new Set();
  const parts = [];
  for (const b of s.parts) {
    if (b.kind === "file" && s.id.startsWith("c-")) {
      if (parts.at(-1)?.kind !== "versions") parts.push({ kind: "versions", files: [] });
      parts.at(-1).files.push(b);
    } else parts.push(b);
  }
  let name = s.title[1]; // Names a table after the section and the heading above it
  const is = inOnly("is", () => parts.map((b) => {
    if (b.kind === "heading") name = `${s.title[1]}: ${b.text}`;
    if (b.kind !== "file") return part[b.kind](b, name, "is");
    const before = found.size;
    const html = part.file(b, "", "is", "", words).replace(/<mark>/g, () => (found.add(found.size), "<mark>"));
    const hint = !before && found.size ? '<p class="hint"><mark>Merkt</mark> í kóðanum: það sem taflan í næsta lið útskýrir.</p>\n' : "";
    return hint + html;
  }).join("\n"));
  const en = s.old ? inOnly("en", () => sectionBody(s.old)) : "";
  return `<div class="is lesson" lang="is">${is}</div>\n${en ? `<div class="en" lang="en">${en}</div>` : ""}`;
}

const quiz = (items) => items.map(({ q, a }) => `${p(q)}${answer(a)}`).join("\n");

// Bootstrap's padding classes in the finished CSS file, in pixels: { "24": "p-4" }
const bootstrapPaddings = () => Object.fromEntries([...read("emir-bootstrap/css/styles.css").matchAll(/\.(p-\w+)\{padding:([\d.]+)(rem)? !important\}/g)]
  .map(([, name, size, rem]) => [Number(size) * (rem ? 16 : 1), name]));

// The beginning and end of a chapter that uses the new template.
const chapterStart = ({ about, words, start, isStart }) => isStart ? `<div class="chapter-start is" lang="is">${inOnly("is", () => renderParts(isStart, isStart[0].text, "is"))}</div>${about ? `<div class="en" lang="en">${inOnly("en", () => chapterStart({ about, words }))}</div>` : ""}` : start ? `<div class="chapter-start">${inLanguages((l) => `<h2>${t(start[l][0].text)}</h2>
${renderParts(start[l].slice(1), start[l][0].text, l)}`)}</div>` : !about ? "" : `<div class="chapter-start">
<h2>${t(["About this chapter", "Um þennan kafla"])}</h2>${about.what.map(p).join("")}
<h3>${t(["What do you need to know first?", "Hvað þarftu að kunna fyrst?"])}</h3>${p(about.before)}
<h3>${t(["What will you know afterwards?", "Hvað kanntu á eftir?"])}</h3><ul>${about.after.map((a) => `<li>${t(a)}</li>`).join("")}</ul>
${words ? `<h3>${t(["New words in this chapter", "Ný orð í þessum kafla"])}</h3>${partList(words.map((key) => glossary[key]), t)}` : ""}</div>`;
const recapSection = (c) => ({ id: `recap-${c.number}`, title: ["Summary and questions", "Samantekt og spurningar"], blocks: [{ list: 1, items: c.recap.points }, { quiz: c.recap.quiz }] });

function component(s) {
  const part = (title, text) => `<dt>${t(title)}</dt><dd>${t(text)}</dd>`;
  return `${s.previews.map(image).join("\n")}
<p class="lead">${t(s.purpose)}</p>
<div class="compare">${code(s.tailwind)}${code(s.bootstrap)}</div>
${(s.extra ?? []).map((c) => code(c)).join("\n")}
<dl>${part(["The HTML", "HTML-ið"], s.html)}${part(["The CSS classes", "CSS-klasarnir"], s.classes)}${part(["The CSS properties", "CSS-eigindin"], s.css)}${part(["Responsive behaviour", "Hegðun eftir skjástærð"], s.responsive)}${part(["Key differences", "Helsti munur"], s.difference)}</dl>
<div class="columns"><div><h3>Tailwind</h3>${p(s.prosTailwind)}</div><div><h3>Bootstrap</h3>${p(s.prosBootstrap)}</div></div>`;
}

const sectionBody = (s) => s.type === "mixed" ? mixed(s) : s.type === "markdown" ? markdown(s) : s.type === "lesson" ? lesson(s) : s.type === "exercise" ? exercise(s) : s.type === "concept" ? concept(s) : s.type === "component" ? component(s) : s.blocks.map((b) => block[Object.keys(b).find((k) => block[k])](b)).join("\n");
const renderSection = (s) => `<section id="${s.id}"${s.type === "mixed" && !s.old ? ' class="is"' : ""}>
<h2>${t(s.title)}</h2>
${sectionBody(s)}
</section>`;

function page(file, title, body, { sections = [], scripts = "", description } = {}) {
  const groups = [...new Set(chapters.map((c) => c.group[0]))].map((name) => chapters.filter((c) => c.group[0] === name));
  const item = (c) => `<li><a href="${c.file}"${c.file === file ? ' aria-current="page"' : ""}>${c.number}. ${t(c.title)}</a></li>`;
  return `<!DOCTYPE html>
<!-- Generated by tools/build-guide.js from learning-guide/src/. Edit the source, not this file. -->
<html lang="is" data-lang="is">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(plain(title)[0])} – The Young Emir Learning Guide</title>
<meta name="description" content="${escape(plain(description ?? title)[0])}">
<link rel="icon" href="../assets/icons/mark.svg" type="image/svg+xml">
<link rel="stylesheet" href="css/guide.css">
<script src="js/language.js"></script>
<script src="js/search-index.js" defer></script>
<script src="js/guide.js" defer></script>
${scripts}</head>
<body>
<a class="skip" href="#content">${t(["Skip to content", "Beint í efni"])}</a>
<header class="top">
<a class="home" href="./">The Young Emir Learning Guide</a>
<form class="search" role="search" data-search>
<label class="hidden-label" for="search">${t(["Search the guide", "Leita í námsvefnum"])}</label>
<input id="search" type="search" autocomplete="off" placeholder="Search / Leita">
<div class="results" data-results hidden></div>
<p class="hidden-label" role="status" data-search-status></p>
</form>
<div class="languages" role="group" aria-label="Language / Tungumál"><button type="button" data-set-lang="is" lang="is" aria-pressed="true">Íslenska</button><button type="button" data-set-lang="en" lang="en" aria-pressed="false">English</button></div>
</header>
<div class="layout">
<nav class="chapters" aria-label="Chapters / Kaflar">
<details open data-chapters><summary>${t(["Chapters", "Kaflar"])}</summary>
${groups.map((g) => `<h2>${t(g[0].group)}</h2><ul>${g.map(item).join("")}</ul>`).join("\n")}
<h2>${t(["The project", "Verkefnið"])}</h2><ul><li><a href="../">${t(["Project overview", "Yfirlit"])}</a></li><li><a href="../emir-tailwind/">The Young Emir – Tailwind</a></li><li><a href="../emir-bootstrap/">The Young Emir – Bootstrap</a></li></ul>
</details>
<script>
// On a phone the chapter list starts closed. This runs before the page is
// drawn, so the text below does not jump.
if (!matchMedia("(min-width: 64rem)").matches) document.querySelector("[data-chapters]").open = false;
</script>
</nav>
<main id="content">
${body}
${[...usedWords].map(wordBox).join("\n")}
</main>
${sections.length ? `<nav class="toc" aria-label="On this page / Á þessari síðu"><h2>${t(["On this page", "Á þessari síðu"])}</h2><ul>${sections.map((s) => `<li${s.type === "mixed" && !s.old ? ' class="is"' : ""}><a href="#${s.id}">${t(s.title)}</a></li>`).join("")}</ul></nav>` : ""}
</div>
</body>
</html>
`;
}

// ---------- Measured facts, read from the finished files ----------
function measure(site) {
  const size = (files) => files.reduce((sum, f) => sum + readFileSync(path.join(root, site, f)).length, 0);
  const zipped = (files) => files.reduce((sum, f) => sum + gzipSync(readFileSync(path.join(root, site, f)), { level: 9 }).length, 0);
  const js = ["js/main.js", ...(site === "emir-bootstrap" ? ["js/bootstrap.bundle.min.js"] : [])];
  const html = read(`${site}/index.html`);
  const own = site === "emir-tailwind" ? ["src/input.css"] : ["scss/_tokens.scss", "scss/_custom.scss", "scss/styles.scss"];
  const ownLines = own.flatMap((f) => read(`${site}/${f}`).replace(/\/\*[\s\S]*?\*\//g, "").split("\n")).filter((l) => l.trim() && !l.trim().startsWith("//")).length;
  // Optional packages differ between computers, so they are not counted.
  const packages = Object.entries(JSON.parse(read(`${site}/package-lock.json`)).packages).filter(([name, p]) => name && !p.optional).length;
  return {
    html: size(["index.html"]), htmlZip: zipped(["index.html"]),
    css: size(["css/styles.css"]), cssZip: zipped(["css/styles.css"]),
    js: size(js), jsZip: zipped(js),
    ownLines, packages,
    elements: [...html.replace(/<!--[\s\S]*?-->/g, "").matchAll(/<[a-z]/g)].length,
    classes: [...html.matchAll(/class="([^"]*)"/g)].reduce((n, m) => n + m[1].split(/\s+/).length, 0),
  };
}

// ---------- Build everything ----------
export async function build() {
  facts = { tailwind: measure("emir-tailwind"), bootstrap: measure("emir-bootstrap"), lighthouse: JSON.parse(read("tools/lighthouse-results.json")) };
  shown = (await import("../learning-guide/src/shown.js")).default;
  chapters = (await import("../learning-guide/src/chapters.js")).default(facts);
  // The summary comes last in the chapters that have one.
  for (const c of chapters) if (c.recap) c.sections = [...c.sections, recapSection(c)];
  for (const c of chapters) if (c.icelandic) {
    const { title, start, sections } = addIcelandic(`chapter-${c.number}`, c.icelandic, c.sections);
    Object.assign(c, { title: [[].concat(c.title)[0], title], isStart: start, sections });
  }
  for (const c of chapters) for (const s of c.sections) {
    if (concepts.has(s.id)) throw new Error(`Two sections have the id ${s.id}`);
    concepts.set(s.id, { page: c.file, title: s.title });
  }
  const files = {};
  chapters.forEach((c, i) => {
    usedWords.clear();
    const around = [[chapters[i - 1], ["Previous", "Fyrri kafli"]], [chapters[i + 1], ["Next", "Næsti kafli"]]]
      .map(([n, label]) => (n ? `<a href="${n.file}"><small>${t(label)}</small> ${n.number}. ${t(n.title)}</a>` : "<span></span>")).join("");
    const body = `<p class="group">${t(c.group)}</p><h1>${c.number}. ${t(c.title)}</h1>\n<p class="intro">${t(c.intro)}</p>\n${chapterStart(c)}\n${c.sections.map(renderSection).join("\n")}\n<nav class="around" aria-label="Previous and next / Fyrri og næsti">${around}</nav>`;
    files[c.file] = page(c.file, c.title, body, { sections: c.sections, description: c.intro, scripts: c.scripts });
  });
  usedWords.clear();
  const intro = (await import("../learning-guide/src/start.js")).default;
  files["index.html"] = page("index.html", intro.title, `<h1>${t(intro.title)}</h1>\n<p class="intro">${t(intro.intro)}</p>
<h2>${t(intro.howTitle)}</h2><ul>${intro.how.map((h) => `<li>${t(h)}</li>`).join("")}</ul>
<h2>${t(["Contents", "Efnisyfirlit"])}</h2>
<ol class="contents" start="0">${chapters.map((c) => `<li><a href="${c.file}">${t(c.title)}</a><p>${t(c.intro)}</p></li>`).join("")}</ol>`);
  // The search looks through titles and texts in both languages.
  const texts = (v) => (typeof v === "string" ? [v] : Array.isArray(v) ? v.flatMap(texts) : v && typeof v === "object" ? Object.entries(v).filter(([k]) => !["code", "sample", "language", "kind", "url", "docs", "tailwind", "bootstrap", "extra", "previews", "visual", "related", "id", "html", "type", "see", "docs", "experiment"].includes(k) || (k === "html" && v.type === "component")).flatMap(([, x]) => texts(x)) : []);
  const words = (html) => html.replace(/<pre[\s\S]*?<\/pre>|<[^>]+>/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/\s+/g, " ").trim().toLowerCase();
  const index = chapters.flatMap((c) => c.sections.map((s) => s.type === "mixed" ? { url: `${c.file}#${s.id}`, en: plain(s.title)[0], is: plain(s.title)[1], also: s.old?.icelandic ?? "", chapter: c.number, ...(s.old ? {} : { onlyIcelandic: true }), text: words(mixed(s)) } : ({ url: `${c.file}#${s.id}`, en: plain(s.title)[0], is: plain(s.title)[1], also: s.icelandic ?? "", chapter: c.number, text: texts([s, shown[s.id]?.about ?? []]).map(clean).join(" ").toLowerCase() })));
  files["js/search-index.js"] = `// Generated by tools/build-guide.js\nconst searchIndex = ${JSON.stringify(index)};\n`;
  return files;
}

if (process.argv[1] === import.meta.filename) {
  const files = await build();
  const check = process.argv.includes("--check");
  const old = Object.entries(files).filter(([name, content]) => !existsSync(path.join(guide, name)) || readFileSync(path.join(guide, name), "utf8") !== content);
  if (check) {
    console.log(old.length ? `Out of date: ${old.map(([n]) => n).join(", ")}. Run: npm run guide` : "Guide matches the source code");
    process.exitCode = old.length ? 1 : 0;
  } else {
    old.forEach(([name, content]) => writeFileSync(path.join(guide, name), content));
    console.log(`Guide built: ${old.length} of ${Object.keys(files).length} files changed`);
  }
}
