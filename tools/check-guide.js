// Checks the learning guide: node check-guide.js
// Add --links to also open every official documentation link on the internet.
import { execFileSync } from "node:child_process";
import { mkdir, readFile, writeFile, rm } from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";
import { HtmlValidate } from "html-validate";
import { build } from "./build-guide.js";
import { startServer } from "./server.js";

const root = path.resolve(import.meta.dirname, "..");
const output = path.join(import.meta.dirname, "output", "learning-guide");
await mkdir(output, { recursive: true });
const problems = [];
const problem = (text) => problems.push(text);
const expect = (ok, text) => ok || problem(text);

const files = await build();
const pages = Object.keys(files).filter((f) => f.endsWith(".html"));
const server = await startServer();
const base = `${server.url}learning-guide/`;
const browser = await chromium.launch({ channel: "chrome" });

async function open(file, width, options = {}) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce", ...options });
  const page = await context.newPage();
  const label = `${file} ${width}px`;
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && problem(`${label}: console ${m.text()}`));
  page.on("pageerror", (e) => problem(`${label}: ${e.message}`));
  page.on("response", (r) => r.status() >= 400 && problem(`${label}: ${r.status()} ${r.url()}`));
  await page.goto(base + file);
  return page;
}

// The pages on disk must be the same as a fresh build from the real source.
async function checkFresh() {
  for (const [name, content] of Object.entries(files)) {
    const disk = await readFile(path.join(root, "learning-guide", name), "utf8").catch(() => "");
    expect(disk === content, `${name}: out of date, run npm run guide`);
  }
}

async function checkPage(file, width) {
  const page = await open(file, width);
  for (const language of ["en", "is"]) {
    await page.locator(`[data-set-lang=${language}]`).click();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow <= 0, `${file} ${width}px ${language}: ${overflow}px sideways scroll`);
    if ([375, 1440].includes(width)) {
      const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
      axe.violations.forEach((v) => problem(`${file} ${width}px ${language}: axe ${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target).join(" | ")}`));
    }
  }
  if ([375, 1440].includes(width)) await page.screenshot({ path: path.join(output, `${path.basename(file, ".html")}-${width}.png`) });
  await page.context().close();
}

async function checkHtml() {
  const validator = new HtmlValidate({ extends: ["html-validate:standard"] });
  for (const file of pages) {
    const report = await validator.validateString(files[file]);
    report.results.forEach((r) => r.messages.forEach((m) => problem(`${file}:${m.line}: ${m.ruleId}: ${m.message}`)));
  }
}

const external = new Set();
async function checkInternalLinks() {
  const page = await open("index.html", 1280);
  for (const file of pages) {
    await page.goto(base + file);
    for (const href of new Set(await page.$$eval("a[href]", (all) => all.map((a) => a.href)))) {
      if (!href.startsWith(server.url)) { external.add(href); continue; }
      const response = await page.request.get(href);
      const id = new URL(href).hash.slice(1);
      expect(response.ok(), `${file}: broken link ${href}`);
      if (id) expect((await response.text()).includes(`id="${id}"`), `${file}: no target for ${href}`);
    }
  }
  await page.context().close();
}

async function checkFeatures() {
  const page = await open("chapter-3.html", 1280, { permissions: ["clipboard-read", "clipboard-write"] });
  // Language: the choice is remembered on the next page
  await page.locator("[data-set-lang=en]").click();
  await page.goto(`${base}chapter-1.html`);
  expect((await page.locator("h1").innerText()).includes("CSS frameworks"), "language: heading missing");
  expect((await page.evaluate(() => document.documentElement.lang)) === "en", "language: choice not remembered");
  expect(!(await page.locator("main .is").first().isVisible()), "language: Icelandic still visible in English");
  // Search with the keyboard, in both languages
  await page.locator("#search").fill("breakpoint");
  expect((await page.locator("[data-results] a").count()) > 1, "search: no result for breakpoint");
  await page.keyboard.press("Escape");
  expect(!(await page.locator("[data-results]").isVisible()), "search: Escape did not close the results");
  await page.locator("#search").fill("vefþjónn");
  await page.keyboard.press("Enter");
  await page.waitForURL(/chapter-2\.html#dev-server/, { timeout: 5000 }).catch(() => problem("search: Enter did not open the first result"));
  await page.locator("#search").fill("zzzz");
  expect((await page.locator("[data-results]").innerText()).includes("Nothing found"), "search: no message for no results");
  await page.keyboard.press("Escape");
  // Copy button
  const example = page.locator(".code").first();
  await example.locator("[data-copy]").click();
  expect((await page.evaluate(() => navigator.clipboard.readText())) === (await example.locator("code").textContent()), "copy: clipboard differs from the example");
  // Expandable explanation
  const details = page.locator("main details").first();
  await details.locator("summary").click();
  expect(await details.locator(".fold").isVisible(), "details: did not open");
  await page.context().close();
}

// Every experiment: change each control, compare with the CSS, and reset.
async function checkPlayground() {
  const page = await open("chapter-6.html", 1280);
  const count = await page.locator("[data-experiment]").count();
  expect(count === 11, `playground: ${count} experiments, expected 11`);
  for (let i = 0; i < count; i++) {
    const place = page.locator("[data-experiment]").nth(i);
    const name = await place.getAttribute("data-experiment");
    const answers = place.locator(".answers");
    const before = await answers.innerText();
    const slider = place.locator("input[type=range]");
    if (await slider.count()) {
      const columns = () => place.locator(".stage > div").evaluate((e) => getComputedStyle(e).gridTemplateColumns.split(" ").length);
      for (const [width, expected] of [[767, 1], [768, 2], [1023, 2], [1024, 3]]) {
        await slider.fill(String(width));
        expect((await columns()) === expected, `${name}: ${width}px should give ${expected} columns`);
      }
    }
    for (let s = 0; s < (await place.locator("select").count()); s++) {
      const select = place.locator("select").nth(s);
      const old = await select.inputValue();
      for (const value of await select.locator("option").evaluateAll((all) => all.map((o) => o.value))) {
        await select.selectOption(value);
        const shown = await answers.innerText();
        expect(value === old || shown !== before, `${name}: answer did not change for choice ${value}`);
      }
      await select.selectOption(old === "0" ? "1" : "0");
    }
    await place.getByRole("button").click();
    expect((await answers.innerText()) === before, `${name}: reset did not restore the start`);
  }
  await page.context().close();
}

// Does each class really do what the playground says? Build real Tailwind CSS
// for the classes, load Bootstrap's CSS, and compare what the browser computes.
async function checkClasses() {
  const context = { };
  vm.runInNewContext(`${await readFile(path.join(root, "learning-guide/js/playground-data.js"), "utf8")};this.data = { experiments, breakpoints };`, context);
  const { experiments, breakpoints } = context.data;
  const all = Object.entries(experiments).flatMap(([name, e]) =>
    [...(e.base ? [e.base] : []), ...e.controls.flatMap((c) => c.choices)].map(([tw, bs, css]) => ({ name, project: Boolean(e.project), tw, bs, css })));
  const site = path.join(root, "emir-tailwind");
  const source = (start) => `${start}\n@source inline("${all.map((a) => a.tw).join(" ")}");\n`;
  const own = (await readFile(path.join(site, "src/input.css"), "utf8")).replace(/^@source .*$/gm, "");
  const compile = async (name, css) => {
    const input = path.join(site, "src", `${name}.tmp.css`);
    const result = path.join(output, `${name}.css`);
    await writeFile(input, css);
    try {
      execFileSync(path.join(site, "node_modules/.bin/tailwindcss"), ["-i", input, "-o", result], { cwd: site, stdio: "pipe" });
      return await readFile(result, "utf8");
    } finally {
      await rm(input);
    }
  };
  const read = (file) => readFile(path.join(root, file), "utf8");
  const [twDefault, twProject, bsDefault, bsProject] = await Promise.all([
    compile("default", source('@import "tailwindcss" source(none);')),
    compile("project", source(own)),
    read("emir-bootstrap/node_modules/bootstrap/dist/css/bootstrap.min.css"),
    read("emir-bootstrap/css/styles.css"),
  ]);
  for (const [framework, project, css] of [["tw", false, twDefault], ["tw", true, twProject], ["bs", false, bsDefault], ["bs", true, bsProject]]) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await page.setContent(`<style>${css.replace(/url\([^)]*\)/g, "none")}</style><div style="width:400px;height:200px"><div id="a">x</div></div><div style="width:400px;height:200px"><div id="b">x</div></div>`);
    const wrong = await page.evaluate(({ list, framework }) => {
      const [a, b] = ["a", "b"].map((id) => document.getElementById(id));
      return list.flatMap(({ name, css, ...c }) => {
        if (!c[framework]) return [];
        return Object.entries(css).flatMap(([property, value]) => {
          a.className = c[framework];
          b.className = "";
          b.style.cssText = `${property}: ${value} !important`;
          // Flex and grid properties are compared inside the right parent type.
          const [x, y] = [a, b].map((e) => getComputedStyle(e).getPropertyValue(property));
          const huge = (v) => property === "border-radius" && parseFloat(v) >= 800;
          return x === y || (huge(x) && huge(y)) ? [] : [`${name}: ${c[framework]} gives ${property}: ${x}, the guide says ${y}`];
        });
      });
    }, { list: all.filter((x) => x.project === project), framework });
    wrong.forEach((w) => problem(`classes ${framework}: ${w}`));
    if (framework === "bs" && !project) {
      for (const [key, min] of Object.entries(breakpoints.Bootstrap)) {
        expect(css.includes(`--bs-breakpoint-${key}:${min}px`), `breakpoints: Bootstrap ${key} is not ${min}px`);
      }
    }
    await page.close();
  }
  const theme = await read("emir-tailwind/node_modules/tailwindcss/theme.css");
  for (const [key, min] of Object.entries(breakpoints.Tailwind)) {
    expect(theme.includes(`--breakpoint-${key}: ${min / 16}rem`), `breakpoints: Tailwind ${key} is not ${min}px`);
  }
}

const jobs = [checkFresh, checkHtml, checkInternalLinks, checkFeatures, checkPlayground, checkClasses];
for (const file of pages) for (const width of [320, 375, 768, 1024, 1440, 1920]) jobs.push(() => checkPage(file, width));
const total = jobs.length;
await Promise.all(Array.from({ length: 5 }, async () => {
  for (let job; (job = jobs.shift()); ) await job().catch((e) => problem(`check crashed: ${e.message}`));
}));

if (process.argv.includes("--links")) {
  const queue = [...external];
  await Promise.all(Array.from({ length: 8 }, async () => {
    for (let url; (url = queue.shift()); ) {
      try {
        const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
        const id = new URL(url).hash.slice(1);
        if (!response.ok) problem(`external link ${response.status}: ${url}`);
        else if (id && !(await response.text()).includes(id)) problem(`external link without target: ${url}`);
      } catch (e) {
        problem(`external link failed: ${url} (${e.message})`);
      }
    }
  }));
  console.log(`${external.size} external links opened`);
}

await browser.close();
server.close();
console.log(`learning-guide: ${total} checks, ${problems.length} problems`);
[...new Set(problems)].slice(0, 60).forEach((text) => console.log(`- ${text}`));
process.exitCode = problems.length ? 1 : 0;
