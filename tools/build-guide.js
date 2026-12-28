// Builds the learning guide: node build-guide.js
// Reads the texts in learning-guide/src/ and copies the code examples straight
// from the real source files, so the guide always shows the real code.
// "node build-guide.js --check" writes nothing, but fails if a page is out of date.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { gzipSync } from "node:zlib";
import path from "node:path";
import hljs from "highlight.js";

const root = path.resolve(import.meta.dirname, "..");
const guide = path.join(root, "learning-guide");
const read = (file) => readFileSync(path.join(root, file), "utf8");

// ---------- Text helpers ----------
export const escape = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// `code` between backticks becomes <code>.
const inline = (s) => escape(s).replace(/`([^`]+)`/g, "<code>$1</code>");
// A text is [English, Icelandic]. A plain string is the same in both.
const t = (text) =>
  Array.isArray(text)
    ? `<span class="is" lang="is">${inline(text[1])}</span><span class="en" lang="en">${inline(text[0])}</span>`
    : inline(text);
const p = (text) => `<p>${t(text)}</p>`;
const plain = (text) => (Array.isArray(text) ? text : [text, text]).map((s) => s.replace(/`/g, ""));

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

function code(source, words = [], found = new Set()) {
  // {shell: "..."} is a command to type. Everything else is a real file.
  const isShell = Boolean(source.shell);
  const text = isShell ? source.shell : snippet(source);
  const name = isShell ? "Terminal" : source[0];
  const language = isShell ? "bash" : (languages[path.extname(source[0])] ?? "bash");
  const tag = isShell ? "" : framework(name);
  return `<div class="code">
<div class="code-bar">${tag ? `<span class="tag ${tag.toLowerCase()}">${tag}</span>` : ""}<span class="file">${escape(name)}</span><button type="button" data-copy>${t(["Copy", "Afrita"])}</button></div>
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
let shown;
const concepts = new Map();

const block = {
  text: (b) => b.text.map(p).join("\n"),
  list: (b) => `<ul>${b.items.map((i) => `<li>${t(i)}</li>`).join("")}</ul>`,
  code: (b) => b.code.map((c) => code(c)).join("\n"),
  // Two lists or code examples side by side
  columns: (b) => `<div class="columns">${b.columns.map((c) => `<div><h3>${t(c.title)}</h3><ul>${c.items.map((i) => `<li>${t(i)}</li>`).join("")}</ul></div>`).join("")}</div>`,
  html: (b) => b.html,
  question: (b) => `<h3>${t(b.question.question)}</h3>${b.question.answer ? p(b.question.answer) : `<p class="translation">${t(["Not written yet.", "Óskrifað enn."])}</p>`}`,
  table: (b) => `<div class="table" role="region" tabindex="0" aria-label="${escape(plain(b.caption)[0])}"><table><caption>${t(b.caption)}</caption><thead><tr>${b.head.map((h) => `<th scope="col">${t(h)}</th>`).join("")}</tr></thead><tbody>${b.rows
    .map((r) => `<tr><th scope="row">${t(r[0])}</th>${r.slice(1).map((c) => `<td>${typeof c === "object" && c.kind ? `<span class="kind ${c.kind}">${t(c.label)}</span>` : t(c)}</td>`).join("")}</tr>`)
    .join("")}</tbody></table></div>`,
};

// ---------- The box that says and shows what is being explained ----------
function shownBox({ about, show }) {
  let body = "";
  if (show.images) body = `<div class="shown-images">${show.images.map(([file, alt, caption]) => `<figure${sizes[file].width < 500 ? ' class="narrow"' : ""}>${image({ file, alt })}<figcaption>${t(caption)}</figcaption></figure>`).join("")}</div>`;
  if (show.flow) body = `<ol class="flow${show.arrows === false ? " no-arrows" : ""}">${show.flow.map((step) => `<li>${t(step)}</li>`).join("")}</ol>`;
  if (show.tree) body = `<pre class="tree" role="group" tabindex="0" aria-label="emir-project">${t(show.tree)}</pre>`;
  if (show.swatches) {
    const colours = [...read("emir-tailwind/src/input.css").matchAll(/--color-([a-z]+): (#[0-9a-f]{6});/g)];
    body = `<ul class="swatches">${colours.map(([, name, hex]) => `<li><span style="background:${hex}"></span>${name}<br><code>${hex}</code></li>`).join("")}</ul>`;
  }
  return `<div class="shown"><h3>${t(["What is being explained?", "Hvað er verið að útskýra?"])}</h3>${p(about)}${body}</div>`;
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

function component(s) {
  const part = (title, text) => `<dt>${t(title)}</dt><dd>${t(text)}</dd>`;
  return `${s.previews.map(image).join("\n")}
<p class="lead">${t(s.purpose)}</p>
<div class="compare">${code(s.tailwind)}${code(s.bootstrap)}</div>
${(s.extra ?? []).map((c) => code(c)).join("\n")}
<dl>${part(["The HTML", "HTML-ið"], s.html)}${part(["The CSS classes", "CSS-klasarnir"], s.classes)}${part(["The CSS properties", "CSS-eigindin"], s.css)}${part(["Responsive behaviour", "Hegðun eftir skjástærð"], s.responsive)}${part(["Key differences", "Helsti munur"], s.difference)}</dl>
<div class="columns"><div><h3>Tailwind</h3>${p(s.prosTailwind)}</div><div><h3>Bootstrap</h3>${p(s.prosBootstrap)}</div></div>`;
}

const renderSection = (s) => `<section id="${s.id}">
<h2>${t(s.title)}</h2>
${s.type === "concept" ? concept(s) : s.type === "component" ? component(s) : s.blocks.map((b) => block[Object.keys(b).find((k) => block[k])](b)).join("\n")}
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
</main>
${sections.length ? `<nav class="toc" aria-label="On this page / Á þessari síðu"><h2>${t(["On this page", "Á þessari síðu"])}</h2><ul>${sections.map((s) => `<li><a href="#${s.id}">${t(s.title)}</a></li>`).join("")}</ul></nav>` : ""}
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
  const facts = { tailwind: measure("emir-tailwind"), bootstrap: measure("emir-bootstrap"), lighthouse: JSON.parse(read("tools/lighthouse-results.json")) };
  shown = (await import("../learning-guide/src/shown.js")).default;
  chapters = (await import("../learning-guide/src/chapters.js")).default(facts);
  for (const c of chapters) for (const s of c.sections) {
    if (concepts.has(s.id)) throw new Error(`Two sections have the id ${s.id}`);
    concepts.set(s.id, { page: c.file, title: s.title });
  }
  const files = {};
  chapters.forEach((c, i) => {
    const around = [[chapters[i - 1], ["Previous", "Fyrri kafli"]], [chapters[i + 1], ["Next", "Næsti kafli"]]]
      .map(([n, label]) => (n ? `<a href="${n.file}"><small>${t(label)}</small> ${n.number}. ${t(n.title)}</a>` : "<span></span>")).join("");
    const body = `<p class="group">${t(c.group)}</p><h1>${c.number}. ${t(c.title)}</h1>\n<p class="intro">${t(c.intro)}</p>\n${c.sections.map(renderSection).join("\n")}\n<nav class="around" aria-label="Previous and next / Fyrri og næsti">${around}</nav>`;
    files[c.file] = page(c.file, c.title, body, { sections: c.sections, description: c.intro, scripts: c.scripts });
  });
  const intro = (await import("../learning-guide/src/start.js")).default;
  files["index.html"] = page("index.html", intro.title, `<h1>${t(intro.title)}</h1>\n<p class="intro">${t(intro.intro)}</p>
<h2>${t(intro.howTitle)}</h2><ul>${intro.how.map((h) => `<li>${t(h)}</li>`).join("")}</ul>
<h2>${t(["Contents", "Efnisyfirlit"])}</h2>
<ol class="contents">${chapters.map((c) => `<li><a href="${c.file}">${t(c.title)}</a><p>${t(c.intro)}</p></li>`).join("")}</ol>`);
  // The search looks through titles and texts in both languages.
  const texts = (v) => (typeof v === "string" ? [v] : Array.isArray(v) ? v.flatMap(texts) : v && typeof v === "object" ? Object.entries(v).filter(([k]) => !["code", "docs", "tailwind", "bootstrap", "extra", "previews", "visual", "related", "id", "html", "type"].includes(k) || (k === "html" && v.type === "component")).flatMap(([, x]) => texts(x)) : []);
  const index = chapters.flatMap((c) => c.sections.map((s) => ({ url: `${c.file}#${s.id}`, en: plain(s.title)[0], is: plain(s.title)[1], chapter: c.number, text: texts([s, shown[s.id]?.about ?? []]).join(" ").replace(/`/g, "").toLowerCase() })));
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
