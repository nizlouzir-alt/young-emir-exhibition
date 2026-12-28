// Checks one version of the site: node check.js emir-tailwind
// Uses the Google Chrome that is already installed. Screenshots go to output/.
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";
import { HtmlValidate } from "html-validate";
import { startServer } from "./server.js";

const site = process.argv[2] ?? "emir-tailwind";
const root = path.resolve(import.meta.dirname, "..");
const output = path.join(import.meta.dirname, "output", site);
const pages = ["index.html", "listamadurinn.html"];
const widths = [320, 375, 768, 1024, 1280, 1440, 1920];
const problems = [];
const problem = (text) => problems.push(text);

const server = await startServer();
const base = `${server.url}${site}/`;
await mkdir(output, { recursive: true });

const browser = await chromium.launch({ channel: "chrome" });

async function open(file, width, options = {}) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce", ...options });
  const page = await context.newPage();
  const label = `${file} ${width}px`;
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && problem(`${label}: console ${m.text()}`));
  page.on("pageerror", (e) => problem(`${label}: ${e.message}`));
  page.on("response", (r) => r.status() >= 400 && problem(`${label}: ${r.status()} ${r.url()}`));
  await page.goto(base + file, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  return page;
}

async function checkLayout(file, width) {
  const page = await open(file, width);
  // Load the lazy images before measuring and taking the screenshot.
  await page.evaluate(async () => {
    const images = [...document.images];
    images.forEach((i) => (i.loading = "eager"));
    await Promise.all(images.map((i) => i.decode().catch(() => {})));
  });
  const result = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    broken: [...document.images].filter((i) => !i.naturalWidth).map((i) => i.src),
    small: [...document.querySelectorAll("a, button, input:not([type=radio])")]
      .map((e) => [e, e.getBoundingClientRect()])
      .filter(([e, r]) => r.width > 1 && (r.width < 24 || r.height < 24))
      .map(([e]) => e.textContent.trim()),
  }));
  if (result.overflow > 0) problem(`${file} ${width}px: ${result.overflow}px sideways scroll`);
  result.broken.forEach((src) => problem(`${file} ${width}px: broken image ${src}`));
  result.small.forEach((t) => problem(`${file} ${width}px: target under 24px: ${t}`));
  await page.screenshot({ path: path.join(output, `${path.basename(file, ".html")}-${width}.png`), fullPage: true });
  if ([320, 768, 1440].includes(width)) {
    const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
    axe.violations.forEach((v) => problem(`${file} ${width}px: axe ${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`));
  }
  await page.context().close();
}

const expect = (ok, text) => ok || problem(text);

async function checkMenu() {
  const page = await open("index.html", 375);
  const button = page.locator("header button");
  const menu = page.locator("#valmynd");
  expect(!(await menu.isVisible()), "menu: should start closed");
  await page.keyboard.press("Tab");
  expect((await page.evaluate(() => document.activeElement.textContent)) === "Beint í efni", "skip link: not first in tab order");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await page.waitForTimeout(500);
  expect(await menu.isVisible(), "menu: Enter did not open it");
  expect((await button.getAttribute("aria-expanded")) === "true", "menu: aria-expanded is wrong");
  await page.screenshot({ path: path.join(output, "menu-open.png") });
  await page.keyboard.press("Escape");
  await page.waitForTimeout(500);
  expect(!(await menu.isVisible()), "menu: Escape did not close it");
  expect(await button.evaluate((b) => b === document.activeElement), "menu: focus did not return to the button");
  await page.context().close();
}

async function checkForm() {
  const page = await open("index.html", 1280);
  await page.clock.setFixedTime(new Date(2027, 0, 31, 12)); // A Sunday
  await page.locator("form button").click();
  expect((await page.locator("#nafn").getAttribute("aria-invalid")) === "true", "form: empty name not marked invalid");
  expect(await page.locator("#nafn").evaluate((i) => i === document.activeElement), "form: focus not on the field with the error");
  // The error text pushes the button down, away from the pointer. Move the
  // pointer off it, so hover does not show in one picture and not the other.
  await page.mouse.move(0, 0);
  await page.waitForTimeout(400);
  await page.locator("#heimsokn").screenshot({ path: path.join(output, "form-error.png") });
  await page.keyboard.type("<b>Sara</b>");
  await page.keyboard.press("Tab");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Enter");
  const text = await page.locator("#heimsokn [role=status]").innerText();
  expect(text.includes("<b>Sara</b>"), `form: name not shown as text: ${text}`);
  expect(text.includes("Sunnudagur 7. febrúar kl. 11") && text.includes("Fjölskyldustund"), `form: wrong date: ${text}`);
  await page.locator("#heimsokn").screenshot({ path: path.join(output, "form-result.png") });
  await page.context().close();
}

// Before the opening, on the last days, and after the exhibition has closed.
async function checkDates() {
  const page = await open("index.html", 1280);
  await page.locator("#nafn").fill("Sara");
  for (const [today, expected] of [[[2026, 11, 28], "Laugardagur 16. janúar kl. 14"], [[2027, 0, 16], "Laugardagur 23. janúar kl. 14"], [[2027, 2, 26], "Laugardagur 27. mars"], [[2027, 2, 27], "Sýningunni er lokið"]]) {
    await page.clock.setFixedTime(new Date(...today, 12));
    await page.locator("form button").click();
    const text = await page.locator("#heimsokn [role=status]").innerText();
    expect(text.includes(expected), `dates: ${today} should give ${expected}: ${text}`);
  }
  await page.context().close();
}

// The close-up: every choice moves the painting and changes the text.
async function checkDetails() {
  const page = await open("index.html", 1280);
  await page.locator("[data-details] input").first().focus();
  const seen = new Set();
  const count = await page.locator("[data-details] input").count();
  for (let i = 0; i < count; i++) {
    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(50);
    seen.add(await page.locator("[data-detail-text]").innerText());
    const name = await page.locator("[data-details] input:checked").getAttribute("value");
    await page.locator("figure").screenshot({ path: path.join(output, `detail-${name}.png`) });
  }
  expect(seen.size === count, `details: ${seen.size} different texts for ${count} choices`);
  await page.context().close();
}

async function checkQuestions() {
  const page = await open("listamadurinn.html", 375);
  const answer = page.getByText("Í safninu Louvre Abu Dhabi.");
  expect(!(await answer.isVisible()), "questions: answer should start closed");
  await page.getByText("Hvar er málverkið í raun og veru?").click();
  await page.waitForTimeout(500);
  expect(await answer.isVisible(), "questions: answer did not open");
  await page.context().close();
}

async function checkLinks() {
  const page = await open("index.html", 1280);
  for (const file of pages) {
    await page.goto(base + file);
    const links = await page.$$eval("a[href]", (all) => all.map((a) => a.href));
    for (const link of new Set(links)) {
      if (!link.startsWith("http://localhost") && !link.startsWith("http://127.0.0.1")) continue; // Only our own pages.
      const response = await page.request.get(link);
      const id = new URL(link).hash.slice(1);
      expect(response.ok(), `${file}: broken link ${link}`);
      if (id) expect((await response.text()).includes(`id="${id}"`), `${file}: no target for ${link}`);
    }
  }
  await page.context().close();
}

async function checkHtml() {
  const validator = new HtmlValidate({ extends: ["html-validate:standard"] });
  for (const file of pages) {
    const report = await validator.validateFile(path.join(root, site, file));
    report.results.forEach((r) => r.messages.forEach((m) => problem(`${file}:${m.line}: ${m.ruleId}: ${m.message}`)));
  }
}

// The checks do not depend on each other. Run them four at a time.
const jobs = [checkMenu, checkForm, checkDates, checkDetails, checkQuestions, checkLinks, checkHtml];
for (const file of pages) for (const width of widths) jobs.push(() => checkLayout(file, width));
const total = jobs.length;
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let job; (job = jobs.shift()); ) await job().catch((e) => problem(`check crashed: ${e.message}`));
  }),
);

await browser.close();
server.close();
console.log(`${site}: ${total} checks, ${problems.length} problems`);
problems.forEach((text) => console.log(`- ${text}`));
process.exitCode = problems.length ? 1 : 0;
