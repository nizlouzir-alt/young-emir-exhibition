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
  const example = page.locator("main .en .code").first();
  await example.locator("[data-copy]").click();
  expect((await page.evaluate(() => navigator.clipboard.readText())) === (await example.locator("code").textContent()), "copy: clipboard differs from the example");
  // Expandable explanation
  const details = page.locator("main .en details").first();
  await details.locator("summary").click();
  expect(await details.locator(".fold").isVisible(), "details: did not open");
  await page.context().close();
}

// Marked words open with the keyboard, close with Escape, and quiz answers open.
async function checkBeginnerParts() {
  for (const width of [375, 1280]) {
    const page = await open("chapter-1.html", width);
    const word = page.locator("main .is .term").first();
    await word.focus();
    await page.keyboard.press("Enter");
    const box = page.locator(".term-box:popover-open");
    expect((await box.count()) === 1, `words ${width}px: the explanation did not open`);
    const place = await box.boundingBox();
    expect(place && place.x >= 0 && place.x + place.width <= width && place.y >= 0 && place.y + place.height <= 900, `words ${width}px: the explanation is outside the screen`);
    const axe = await new AxeBuilder({ page }).analyze();
    axe.violations.forEach((v) => problem(`words ${width}px: axe ${v.id}`));
    await page.screenshot({ path: path.join(output, `word-${width}.png`) });
    await page.keyboard.press("Escape");
    expect((await box.count()) === 0, `words ${width}px: Escape did not close the explanation`);
    const answer = page.locator("#recap-1 details").first();
    await answer.locator("summary").click();
    expect(await answer.locator(".fold").isVisible(), `quiz ${width}px: the answer did not open`);
    await page.context().close();
  }
}

// Chapter 0: every interactive example, with the mouse and with the keyboard.
async function checkChapter0() {
  // 640 pixels with double density is the same as a 1280 pixel window at 200% zoom.
  for (const width of [320, 640, 768, 1280]) {
    const page = await open("chapter-0.html#s-card", width, width === 640 ? { deviceScaleFactor: 2 } : {});
    const top = await page.locator("#s-card").evaluate((e) => e.getBoundingClientRect().top);
    expect(top >= 0 && top < 120, `chapter 0 ${width}px: the address #s-card does not open the exercise (${top})`);
    const at = `chapter 0 ${width}px`;
    const is = (actual, expected, what) => expect(actual === expected, `${at}: ${what} is "${actual}", expected "${expected}"`);
    const press = async (place, key = "Enter") => { await place.focus(); await page.keyboard.press(key); };
    expect((await page.locator("[data-live]:not([hidden])").count()) === (await page.locator("[data-live]").count()), `${at}: an example did not start`);
    expect(!(await page.locator("[data-reading]:visible").count()), `${at}: the reading version is still visible`);

    // The exercise
    const b = page.locator("#space-b");
    const row = (name) => page.locator("[data-live=spacing] tr", { hasText: name }).locator("td").innerText();
    const state = () => page.evaluate(() => {
      const of = (name) => getComputedStyle(document.querySelector(`[data-card=${name}]`));
      const box = (name) => document.querySelector(`[data-card=${name}]`);
      return { a: of("A").paddingLeft, b: of("B").paddingLeft, border: of("B").borderTopWidth + of("A").borderTopWidth, same: box("A").offsetWidth === box("B").offsetWidth, fits: box("B").scrollWidth <= box("B").clientWidth, css: document.querySelector("[data-css]").textContent, value: document.querySelector("#space-b").value, text: document.querySelector("#space-b").getAttribute("aria-valuetext") };
    });
    const none = "Enginn samsvarandi klasi í bilakvarðanum";
    for (const [value, tw, bs, difference] of [[24, "p-6", "p-4", "16 pixlar"], [8, "p-2", "p-2", "Enginn"], [0, "p-0", "p-0", "8 pixlar"], [64, "p-16", "p-64", "56 pixlar"], [13, "p-3.25", none, "5 pixlar"], [16, "p-4", "p-3", "8 pixlar. Bilið á B er tvöfalt"]]) {
      if (value !== 24) await b.fill(String(value));
      const now = await state();
      is(now.a, "8px", "card A");
      is(now.b, `${value}px`, "card B");
      is(now.css, `${value}px`, "the CSS line");
      is(now.border, "2px2px", "the borders");
      expect(now.same && now.fits, `${at}: the cards differ in width or the text does not fit at ${value}`);
      is(await row("Tailwind-klasi"), tw, `Tailwind at ${value}`);
      is(await row("Bootstrap-klasi"), bs, `Bootstrap at ${value}`);
      expect((await row("Munur")).startsWith(difference), `${at}: difference at ${value}: ${await row("Munur")}`);
    }
    await press(b, "ArrowRight");
    is((await state()).text, "17 pixlar", "arrow key");
    await press(page.locator("[data-reset]"));
    const reset = await state();
    is(`${reset.b} ${reset.css} ${reset.value} ${await row("B í rem")}`, "24px 24px 24 1.5rem", "after reset");
    expect(await page.locator("[data-reset]").evaluate((e) => e === document.activeElement), `${at}: reset lost the focus`);

    // px and rem
    const rem = page.locator("[data-live=rem]");
    is(`${await rem.locator("[data-px]").innerText()} ${await rem.locator("[data-rem]").innerText()}`, "24 pixlar 24 pixlar", "rem at 16");
    await press(rem.locator("input").first(), "ArrowDown");
    is(`${await rem.locator("[data-px]").innerText()} ${await rem.locator("[data-rem]").innerText()}`, "24 pixlar 30 pixlar", "rem at 20");

    // Steps, choices, class and menu
    for (const steps of await page.locator("[data-steps]").all()) {
      const count = await steps.locator("ol > li").count();
      for (let i = 1; i < count; i++) {
        is(await steps.locator("ol > li:visible").count(), i, "visible steps");
        await press(steps.locator("[data-next]"), i % 2 ? "Enter" : "Space");
      }
      is(await steps.locator("[data-next]").innerText(), "Byrja aftur", "last step");
      await press(steps.locator("[data-next]"));
      is(await steps.locator("ol > li:visible").count(), 1, "steps after restart");
    }
    for (const name of ["parts-html", "parts-element"]) for (const part of ["paragraph", "card", "heading"]) {
      await press(page.locator(`[data-live=${name}] [data-choose=${part}]`));
      is(await page.locator(`[data-live=${name}] .label:visible`).count(), 2, `labels for ${part}`);
    }
    await press(page.locator("[data-live=link] input").first(), "ArrowDown");
    is((await page.locator("[data-live=link] [data-text]").allInnerTexts()).join(), "Um málarann,Um málarann", "link text");
    await press(page.locator("[data-live=colour] input").first(), "ArrowDown");
    is(await page.locator("[data-heading]").evaluate((e) => getComputedStyle(e).color), "rgb(159, 52, 32)", "heading colour");
    await press(page.locator("[data-both]"), "Space");
    is(await page.locator("[data-second]").evaluate((e) => getComputedStyle(e).backgroundColor), "rgb(228, 214, 181)", "second group");
    const menu = page.locator("[data-live=menu] button");
    await press(menu);
    expect(await page.locator("#example-menu").isVisible() && (await menu.getAttribute("aria-expanded")) === "true", `${at}: the menu did not open`);
    await page.keyboard.press("Tab");
    await page.keyboard.press("Escape");
    expect(!(await page.locator("#example-menu").isVisible()) && await menu.evaluate((e) => e === document.activeElement), `${at}: Escape did not close the menu`);
    const answer = page.locator("#recap-0 .is .answer").first();
    is(await answer.locator("summary").innerText(), "Sýna svar", "closed answer");
    await press(answer.locator("summary"));
    is(await answer.locator("summary").innerText(), "Fela svar", "open answer");
    // Everything is open now: check the accessibility and the width again.
    const axe = await new AxeBuilder({ page }).analyze();
    axe.violations.forEach((v) => problem(`${at}: axe ${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target).join(" | ")}`));
    is(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0, "sideways scroll");
    await page.context().close();
  }
  // Without JavaScript the reading version, the code and the answers are there.
  const page = await open("chapter-0.html", 768, { javaScriptEnabled: false });
  expect((await page.locator("[data-reading]:visible").count()) === (await page.locator("[data-reading]").count()), "chapter 0 without JavaScript: reading version missing");
  expect(!(await page.locator("[data-live]:visible, .step-controls:visible").count()), "chapter 0 without JavaScript: controls that do not work are visible");
  await page.locator("#s-card .is .answer summary").first().click();
  expect(await page.locator("#s-card .is .answer .fold").first().isVisible(), "chapter 0 without JavaScript: the answer did not open");
  await page.context().close();
}

// Every experiment: change each control, compare with the CSS, and reset.
async function checkPlayground() {
  for (const language of ["is", "en"]) {
  const page = await open("chapter-6.html", 1280);
  await page.locator(`[data-set-lang=${language}]`).click();
  const experiments = page.locator(`.${language} [data-experiment]`);
  const count = await experiments.count();
  expect(count === 11, `playground ${language}: ${count} experiments, expected 11`);
  for (let i = 0; i < count; i++) {
    const place = experiments.nth(i);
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
}

// The Icelandic exercises: follow the steps in the text and measure the preview.
async function checkExercises() {
  for (const width of [320, 1280]) {
    const page = await open("chapter-6.html", width);
    const at = (name) => page.locator(`.is [data-experiment=${name}]`);
    const pick = async (name, ...labels) => { for (const [i, label] of labels.entries()) if (label !== null) await at(name).locator("select").nth(i).selectOption({ label }); };
    const has = async (name, ...texts) => {
      const all = (await at(name).innerText()).replace(/\u00a0/g, " ");
      texts.forEach((text) => expect(all.includes(text), `exercise ${name} ${width}px: "${text}" is not shown`));
    };
    const measure = (name, code) => at(name).locator("[data-target]").evaluate(code);
    const near = (actual, expected, what) => expect(Math.abs(actual - expected) < 0.6, `exercise ${what} ${width}px: ${actual}, expected ${expected}`);
    for (const [label, n] of [["0rem (0 px)", 0], ["1rem (16 px)", 16], ["2rem (32 px)", 32]]) {
      await pick("margin", label);
      near(await measure("margin", (e) => e.getBoundingClientRect().left - e.parentElement.getBoundingClientRect().left), n, "margin");
    }
    await has("margin", "32 px.", "Enginn samsvarandi klasi í þessum kvarða: margin: 2rem", "Viðbót verkefnisins: m-32", "m-8");
    const box = (e) => [e.offsetWidth, e.firstElementChild.offsetWidth, e.firstElementChild.offsetHeight];
    await pick("padding", "0rem (0 px)");
    const small = await measure("padding", box);
    await pick("padding", "3rem (48 px)");
    const large = await measure("padding", box);
    near(large[0] - small[0], 96, "padding");
    expect(large[1] === small[1] && large[2] === small[2], `exercise padding ${width}px: the content changed size`);
    await pick("padding", "1.5rem (24 px)");
    await has("padding", "p-6", "p-4", "24 px");
    await pick("gap", "1.5rem (24 px)");
    await has("gap", "2 × 24 px = 48 px");
    // Flexbox: the numbers keep their order in the HTML, and wrap makes more lines.
    const order = (e) => [...e.children].map((c) => c.textContent).join("");
    const lines = (e) => new Set([...e.children].map((c) => c.offsetTop)).size;
    await at("flexbox").locator("input[type=checkbox]").check();
    expect((await measure("flexbox", lines)) === 1, "exercise flexbox: nowrap has more than one line");
    await pick("flexbox", "row-reverse", "wrap");
    expect((await measure("flexbox", order)) === "1234567" && (await measure("flexbox", lines)) > 1, "exercise flexbox: wrap or order is wrong");
    await at("flexbox").getByRole("button").click();
    expect(!(await at("flexbox").locator("input[type=checkbox]").isChecked()), "exercise flexbox: reset did not restore the width");
    for (const n of [1, 2, 3, 4]) {
      await pick("grid", `repeat(${n}, minmax(0, 1fr))`);
      expect((await measure("grid", (e) => getComputedStyle(e).gridTemplateColumns.split(" ").length)) === n, `exercise grid: not ${n} columns`);
    }
    await has("grid", "Önnur leið með Flexbox: row row-cols-4");
    const free = (e) => { const [a, b, c] = [e.getBoundingClientRect(), e.firstElementChild.getBoundingClientRect(), e.lastElementChild.getBoundingClientRect()]; return [b.left - a.left, a.right - c.right, b.top - a.top, a.bottom - b.bottom]; };
    await pick("alignment", "center", "center");
    const middle = await measure("alignment", free);
    expect(Math.abs(middle[0] - middle[1]) < 1 && Math.abs(middle[2] - middle[3]) < 1 && middle[0] > 5 && middle[2] > 5, `exercise alignment ${width}px: not in the middle ${middle}`);
    await pick("alignment", "flex-end", "flex-end");
    const end = await measure("alignment", free);
    expect(end[1] < 1 && end[3] < 1, `exercise alignment ${width}px: not at the end ${end}`);
    await pick("alignment", null, "stretch");
    near((await measure("alignment", free))[2] + end[3], 0, "alignment stretch");
    for (const [label, n] of [["50%", 72], ["5rem (80 px)", 80], ["100%", 144]]) {
      await pick("size", "50%", label);
      near(await measure("size", (e) => e.offsetHeight), n, "size");
    }
    for (const label of ["0", "0.5rem (8 px)", "50rem (800 px)"]) {
      await pick("radius", label);
      expect((await measure("radius", (e) => `${e.offsetWidth}x${e.offsetHeight}`)) === "192x96", `exercise radius ${width}px: the size changed`);
    }
    await has("radius", "48 px");
    await pick("typography", "1rem (16 px)", "400", "normal");
    await pick("typography", "2rem (32 px)");
    await pick("typography", null, "700");
    const font = (e) => { const c = getComputedStyle(e); return [c.fontSize, c.fontWeight, c.fontStyle].join(); };
    expect((await measure("typography", font)) === "32px,700,normal", "exercise typography: a setting changed another one");
    await pick("typography", null, null, "italic");
    expect((await measure("typography", font)) === "32px,700,italic", "exercise typography: italic is wrong");
    await has("typography", "sérsniðið gildi");
    await pick("colours", "ink", "sand");
    const first = (await at("colours").innerText()).match(/Litaskil ([\d,]+:1)/)?.[1];
    await pick("colours", "sand", "ink");
    await has("colours", `Litaskil ${first}`, "Textinn í sýninu er", "Viðbót verkefnisins: bg-sand text-ink");
    await pick("colours", "sand", "sand");
    await has("colours", "Litaskil 1,0:1");
    const number = at("breakpoints").locator("input[type=number]");
    expect((await number.inputValue()) === "700", "exercise breakpoints: does not start at 700");
    const cells = () => at("breakpoints").locator(".answers code").allInnerTexts();
    for (const [n, columns, tw, bs] of [[767, 1, false, false], [768, 2, false, false], [991, 2, false, false], [992, 2, false, true], [1000, 2, false, true], [1023, 2, false, true], [1024, 3, true, true]]) {
      await number.fill(String(n));
      await page.keyboard.press("Enter");
      const now = await cells();
      const real = await at("breakpoints").locator(".stage > div").evaluate((e) => getComputedStyle(e).gridTemplateColumns.split(" ").length);
      expect(real === columns && now[0].includes("lg (") === tw && now[1].includes("lg (") === bs, `exercise breakpoints: wrong at ${n}px`);
    }
    await page.keyboard.press("ArrowUp");
    await page.keyboard.press("Enter");
    expect((await number.inputValue()) === "1025", "exercise breakpoints: the arrow key does not move one pixel");
    for (const button of await page.locator(".is [data-experiment]").getByRole("button").all()) await button.click();
    expect((await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0, `exercises ${width}px: sideways scroll`);
    await page.context().close();
  }
}

// Chapters 1-5, 7 and 8: every interactive example, with the keyboard.
async function checkExamples(width) {
  {
    const go = (n, hash = "") => open(`chapter-${n}.html${hash}`, width, width === 640 ? { deviceScaleFactor: 2 } : {});
    const at = (what) => `examples ${width}px: ${what}`;
    const press = async (place) => { await place.focus(); await place.page().keyboard.press("Enter"); };
    const live = (page, name) => page.locator(`[data-live="${name}"]`);
    const end = async (page) => {
      expect(!(await page.locator("[data-live][hidden]").count()), at("an example did not start"));
      expect((await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0, at(`sideways scroll in ${page.url()}`));
      const axe = await new AxeBuilder({ page }).analyze();
      axe.violations.forEach((v) => problem(at(`${page.url()} axe ${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target).join(" | ")}`)));
      await page.context().close();
    };

    let page = await go(1);
    const button = live(page, "button");
    await button.locator("input").first().focus();
    await page.keyboard.press("ArrowDown");
    expect((await button.locator("[data-name]").innerText()) === "btn-secondary" && (await button.locator("[data-rule]:visible mark").innerText()) === ".btn-secondary", at("button: wrong name or rule"));
    expect((await button.locator("[data-button]").evaluate((e) => getComputedStyle(e).backgroundColor + e.getAttribute("href"))) === "rgb(228, 214, 181)../emir-tailwind/#heimsokn", at("button: colour or link is wrong"));
    await end(page);

    page = await go(2);
    for (const [name, count] of [["path", 5], ["build", 4]]) {
      const place = live(page, name);
      await place.locator("input").nth(1).check();
      for (let i = 1; i < count; i++) {
        expect((await place.locator(".path > li:visible").count()) === i, at(`${name}: step ${i}`));
        await press(place.locator("[data-next]"));
      }
      const text = await place.innerText();
      expect(text.includes(name === "path" ? "young-emir-studying-1600.jpg er myndin" : "npm run build:css") && text.includes("emir-bootstrap") && text.includes("Byrja aftur"), at(`${name}: the end is wrong`));
      await press(place.locator("[data-next]"));
      expect((await place.locator(".path > li:visible").count()) === 1, at(`${name}: did not start again`));
    }
    await end(page);

    page = await go(3);
    const cards = live(page, "cards");
    for (const [n, columns, sides] of [[767, 1, 24], [768, 3, 40], [1023, 3, 40], [1024, 3, 80]]) {
      await press(cards.locator(`[data-try="${n}"]`));
      const now = await cards.locator("[data-page]").evaluate((e) => { const c = e.querySelector("[data-cards]"); const s = getComputedStyle(c); return [s.gridTemplateColumns.split(" ").length, parseFloat(s.marginLeft) / e.clientWidth]; });
      expect(now[0] === columns && Math.abs(now[1] - sides / n) < 0.01, at(`cards at ${n}: ${now}`));
      const text = await cards.innerText();
      expect(text.includes(`${sides} px hvorum megin`) && text.includes("Gildir: þrír dálkar") === (columns === 3), at(`cards at ${n}: the table is wrong`));
    }
    await end(page);

    page = await go(4);
    const marks = live(page, "marks");
    for (const [limit, tests] of [[0, [[991, 1], [992, 2], [1000, 2], [1024, 2]]], [1, [[992, 1], [1000, 1], [1023, 1], [1024, 2]]]]) {
      await marks.locator("input[type=radio]").nth(limit).check();
      for (const [n, columns] of tests) {
        await press(marks.locator(`[data-try="${n}"]`));
        expect((await marks.locator("[data-cards]").evaluate((e) => getComputedStyle(e).gridTemplateColumns.split(" ").length)) === columns, at(`marks ${limit} at ${n}`));
        const states = await marks.locator("[data-state]").allInnerTexts();
        expect(states.join() === [n >= 992, n >= 1024].map((on) => (on ? "Virkt" : "Óvirkt")).join(), at(`marks at ${n}: ${states}`));
      }
    }
    const question = live(page, "question");
    for (const open of ["true", "false"]) {
      await press(question.locator("button"));
      expect((await question.locator("button").getAttribute("aria-expanded")) === open && (await question.locator("#sample-answer").isVisible()) === (open === "true") && (await question.locator("[data-expanded]").innerText()) === open, at(`question: not together when ${open}`));
    }
    await end(page);

    page = await go(5);
    const ten = live(page, "ten-parts");
    expect((await ten.locator("[data-choose]").count()) === 10, at("not ten parts"));
    for (const choice of await ten.locator("[data-choose]").all()) {
      await press(choice);
      const id = await choice.getAttribute("data-choose");
      expect((await ten.locator("[data-panel]:visible").getAttribute("data-panel")) === id && (await ten.locator("[data-panel]:visible img").isVisible()), at(`part ${id} is not shown`));
      const versions = page.locator(`#${id} [data-versions]`);
      for (const name of ["Bootstrap", "Tailwind", "Báðar útgáfur"]) {
        const button = versions.getByRole("button", { name, exact: true });
        await button.scrollIntoViewIfNeeded();
        await button.focus();
        const before = await button.evaluate((e) => e.getBoundingClientRect().top);
        await page.keyboard.press("Enter");
        const after = await button.evaluate((e) => [e.getBoundingClientRect().top, document.activeElement === e]);
        expect(Math.abs(after[0] - before) < 2 && after[1], at(`${id} ${name}: the place or focus moved`));
        const shown = (await versions.locator("[data-version]:visible").evaluateAll((all) => all.map((e) => e.dataset.version))).join();
        expect(shown === (name === "Báðar útgáfur" ? "Tailwind,Bootstrap" : name), at(`${id}: ${shown} is shown for ${name}`));
      }
    }
    const theme = live(page, "theme");
    const sample = () => theme.locator("[data-sample]").evaluate((e) => { const s = getComputedStyle(e); return `${s.backgroundColor} ${s.color}`; });
    expect((await sample()) === "rgb(30, 26, 22) rgb(239, 230, 212)", at("theme: dark is wrong"));
    await theme.locator("input").nth(1).check();
    expect((await sample()) === "rgb(239, 230, 212) rgb(30, 26, 22)" && (await theme.innerText()).includes("outline-color: #9f3420"), at("theme: light is wrong"));
    const motion = live(page, "motion");
    await press(motion.locator("[data-play]"));
    expect((await motion.innerText()).includes("Milliskrefunum er sleppt") && (await motion.locator("[data-moving]").evaluate((e) => e.getAnimations().length + getComputedStyle(e).transform)) === "0matrix(1, 0, 0, 1, 0, 0)", at("motion: reduced motion is wrong"));
    await end(page);

    page = await go(7);
    const sizes = live(page, "sizes");
    for (const [i, texts] of [[0, ["4,6 KB", "25,3 KB", "25,5 KB"]], [1, ["18,2 KB", "183,9 KB", "84,1 KB"]]]) {
      await sizes.locator("input").nth(i).check();
      const text = await sizes.innerText();
      texts.forEach((t) => expect(text.includes(t), at(`sizes: ${t} is missing`)));
    }
    await end(page);

    page = await go(8);
    const problems = live(page, "problems");
    expect((await problems.locator("[data-choose]").count()) === 6, at("not six problems"));
    for (const choice of await problems.locator("[data-choose]").all()) {
      await press(choice);
      for (let i = 1; i < 4; i++) await press(problems.locator("[data-next]"));
      const text = await problems.locator("[data-panel]:visible").innerText();
      expect(["Aðstæður.", "Skýring.", "Úrbót.", "Prófun."].every((t) => text.includes(t)), at("a problem does not show all four steps"));
    }
    await end(page);
  }
}
async function checkMotion() {
  // With motion allowed, the painting moves once and stops at 0 degrees.
  const page = await open("chapter-5.html", 1280, { reducedMotion: "no-preference" });
  const image = page.locator("[data-moving]");
  await page.locator("[data-play]").click();
  const [time, times] = await image.evaluate((e) => { const { duration, iterations } = e.getAnimations()[0].effect.getTiming(); return [duration, iterations]; });
  await page.waitForTimeout(700);
  expect(time === 500 && times === 1 && (await image.evaluate((e) => e.getAnimations().length)) === 0, "motion: not half a second, once");
  await page.context().close();
}

// Icelandic chapters 1-8: ids, answers, pictures, code and the measured numbers.
async function checkIcelandic(n) {
  const strip = (text) => text.replace(/\s/g, "");
  {
    const text = await readFile(path.join(root, `learning-guide/src/text/chapter-${n}.is.md`), "utf8");
    const page = await open(`chapter-${n}.html`, 1280);
    for (const [, id] of text.matchAll(/<!-- id: (\S+) -->/g)) {
      expect((await page.locator(`[id="${id}"]`).count()) === 1, `chapter ${n}: the id ${id} is not there exactly once`);
      const visit = await open(`chapter-${n}.html#${id}`, 1280);
      await visit.waitForTimeout(50);
      const [top, end] = await visit.locator(`[id="${id}"]`).evaluate((e) => [e.getBoundingClientRect().top, scrollY + innerHeight >= document.documentElement.scrollHeight - 2]);
      expect((top >= 0 && top < 130) || end, `chapter ${n}: the address #${id} does not open the section (${top})`);
      await visit.context().close();
    }
    const raw = await page.locator("main .is").evaluateAll((all) => all.map((e) => e.innerText).join("\n"));
    expect(!/\[Mynd|\[Gagnvirk|Myndatexti:|- Stilling|<<|\{\{|\[ATHUGA|Kóði \(/.test(raw), `chapter ${n}: marks from the text file are visible`);
    // The examples in the text are still the same as the real files.
    const shown = (await page.locator(".is .code code").allTextContents()).map(strip);
    for (const [, file, sample] of text.matchAll(/^Kóði \((.+)\):\n\n```\n([\s\S]*?)\n```/gm)) expect(shown.includes(strip(sample)), `chapter ${n}: the example from ${file} has changed. Check that the explanation still fits.`);
    for (const img of await page.locator(".is img").all()) {
      await img.evaluate((e) => { e.loading = "eager"; return e.decode(); }).catch(async () => problem(`chapter ${n}: a picture did not load ${await img.getAttribute("src")}`));
      expect(((await img.getAttribute("alt")) ?? "").length > 10, `chapter ${n}: a picture has no description`);
    }
    // Answers open, the button says so, and they close again.
    const answers = page.locator(".is .answer");
    expect((await answers.count()) === (n === 6 ? 14 : 3), `chapter ${n}: ${await answers.count()} answers`);
    for (const answer of await answers.all()) {
      const button = answer.locator("summary");
      await button.focus();
      for (const [label, open] of [["Fela svar", true], ["Sýna svar", false]]) {
        await page.keyboard.press("Enter");
        expect((await button.innerText()) === label && (await answer.locator(".fold").isVisible()) === open, `chapter ${n}: an answer and its button do not agree`);
      }
    }
    // The measured numbers in the text are the ones the guide measures now.
    if (n === 7) {
      const rows = (language) => page.locator("main table").evaluateAll((all, language) => all.filter((e) => e.closest(`.${language}`)).flatMap((e) => [...e.rows].map((r) => [...r.cells].map((c) => c.textContent.trim()))), language);
      const numbers = (list) => list.map((r) => r.slice(1, 3).join(" | ").replace(/(\d)\.(\d)/g, "$1,$2").match(/\d+(?:,\d+)?/g)?.join(" ")).filter(Boolean);
      const is = numbers((await rows("is")).filter((r) => !/^(sem|LCP)/.test(r[0]) && !["Mælt", "Skjalfest", "Mat"].includes(r[0])));
      const en = numbers(await rows("en"));
      expect(en.length > 15 && en.every((r) => is.includes(r)), `chapter 7: numbers differ from the measurements: ${en.filter((r) => !is.includes(r)).join(" / ")}`);
    }
    await page.context().close();
    // Without JavaScript: text, code, tables and answers, but no controls that do nothing.
    const quiet = await open(`chapter-${n}.html`, 768, { javaScriptEnabled: false });
    expect(!(await quiet.locator("[data-live]:visible, main select:visible, main input:visible").count()), `chapter ${n} without JavaScript: controls are visible`);
    const missing = await quiet.locator("main .is .code").evaluateAll((all) => all.filter((e) => !e.closest("[data-live], details") && !e.offsetHeight).length);
    expect(!missing, `chapter ${n} without JavaScript: ${missing} code examples are hidden`);
    if (n === 6) expect((await quiet.locator(".is [data-experiment] table:visible").count()) >= 11, "chapter 6 without JavaScript: the tables are missing");
    await quiet.locator(".is .answer summary").first().click();
    expect(await quiet.locator(".is .answer .fold").first().isVisible(), `chapter ${n} without JavaScript: the answer did not open`);
    await quiet.context().close();
  }
}

// Does each class really do what the playground says? Build real Tailwind CSS
// for the classes, load Bootstrap's CSS, and compare what the browser computes.
async function checkClasses() {
  const context = { };
  vm.runInNewContext(`${await readFile(path.join(root, "learning-guide/js/playground-data.js"), "utf8")};this.data = { experiments, breakpoints };`, context);
  const { experiments, breakpoints } = context.data;
  const all = Object.entries(experiments).flatMap(([name, e]) =>
    [...(e.base ? [e.base] : []), ...e.controls.flatMap((c) => c.choices)].flatMap(([tw, bs, css, added]) => [
      { name, project: Boolean(e.project), tw, bs, css },
      ...(added ? [{ name, project: true, tw, bs: added, css }] : []), // A step added in this project
    ]));
  // The slider in chapter 0 can choose every whole pixel from 0 to 64.
  const [, paddings] = files["chapter-0.html"].match(/data-paddings='([^']+)'/);
  const bootstrap = JSON.parse(paddings);
  for (let n = 0; n <= 64; n++) all.push({ name: `chapter 0 at ${n}px`, project: true, tw: `p-${n / 4}`, bs: bootstrap[n], css: { "padding-left": `${n}px` } });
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

const jobs = [checkFresh, checkHtml, checkInternalLinks, checkFeatures, checkBeginnerParts, checkChapter0, checkPlayground, checkExercises, checkMotion, checkClasses,
  ...[320, 640, 768, 1000, 1024, 1280].map((width) => () => checkExamples(width)),
  ...[1, 2, 3, 4, 5, 6, 7, 8].map((n) => () => checkIcelandic(n))];
for (const file of pages) for (const width of [320, 375, 768, 1024, 1440, 1920]) jobs.push(() => checkPage(file, width));
const total = jobs.length;
await Promise.all(Array.from({ length: 7 }, async () => {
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
