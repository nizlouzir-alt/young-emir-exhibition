// Checks the overview page and the finished site: node check-site.js
// 1. Builds each version in an empty folder, without the other version.
// 2. Collects the site with the same command as .github/workflows/deploy.yml.
// 3. Opens every page under a subpath, as on GitHub Pages, and tries all links.
import { exec } from "node:child_process";
import { promisify } from "node:util";
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync, mkdirSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";
import { HtmlValidate } from "html-validate";
import { startServer } from "./server.js";

const run = promisify(exec);
const root = path.resolve(import.meta.dirname, "..");
const output = path.join(import.meta.dirname, "output", "overview");
mkdirSync(output, { recursive: true });
const temp = realpathSync(mkdtempSync(path.join(os.tmpdir(), "emir-site-")));
const problems = [];
const problem = (text) => problems.push(text);
const expect = (ok, text) => ok || problem(text);
const sites = ["emir-tailwind", "emir-bootstrap"];
const generated = ["css/styles.css", "js/bootstrap.bundle.min.js"];
const copy = (from, to) => cpSync(from, to, { recursive: true, filter: (f) => !/node_modules|output|\.DS_Store/.test(path.relative(root, f)) });
const listFiles = (folder) => readdirSync(folder, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => path.relative(folder, path.join(f.parentPath, f.name)));

const browser = await chromium.launch({ channel: "chrome" });

// Opens every page in a folder and reports missing files, errors and dead links.
async function crawl(folder, name, followLinks) {
  const server = await startServer(folder);
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const pages = listFiles(folder).filter((f) => f.endsWith(".html"));
  const queue = [...pages];
  await Promise.all(Array.from({ length: 4 }, async () => {
    for (let file; (file = queue.shift()); ) {
      const page = await context.newPage();
      const label = `${name}/${file}`;
      page.on("console", (m) => ["error", "warning"].includes(m.type()) && problem(`${label}: console ${m.text()}`));
      page.on("pageerror", (e) => problem(`${label}: ${e.message}`));
      page.on("response", (r) => r.status() >= 400 && problem(`${label}: ${r.status()} ${r.url()}`));
      page.on("request", (r) => expect(r.url().startsWith(server.url) || r.url().startsWith("data:"), `${label}: request outside the site ${r.url()}`));
      await page.goto(server.url + file);
      const images = await page.evaluate(async () => {
        const all = [...document.images];
        all.forEach((i) => (i.loading = "eager"));
        await Promise.all(all.map((i) => i.decode().catch(() => {})));
        return all.filter((i) => !i.naturalWidth).map((i) => i.src);
      });
      images.forEach((src) => problem(`${label}: broken image ${src}`));
      if (followLinks) {
        for (const href of new Set(await page.$$eval("a[href]", (all) => all.map((a) => a.href)))) {
          if (!href.startsWith(server.url)) continue;
          const response = await page.request.get(href);
          const id = new URL(href).hash.slice(1);
          expect(response.ok(), `${label}: broken link ${href}`);
          if (id) expect((await response.text()).includes(`id="${id}"`), `${label}: no target for ${href}`);
        }
      }
      await page.close();
    }
  }));
  await context.close();
  server.close();
  return pages.length;
}

// Each version alone in a folder with the shared assets: install, build, open.
async function checkAlone(site) {
  const folder = path.join(temp, `only-${site}`);
  copy(path.join(root, "assets"), path.join(folder, "assets"));
  copy(path.join(root, site), path.join(folder, site));
  generated.forEach((f) => rmSync(path.join(folder, site, f), { force: true }));
  await run("npm ci --no-audit --no-fund && npm run build", { cwd: path.join(folder, site) });
  for (const file of generated.filter((f) => existsSync(path.join(root, site, f)))) {
    expect(readFileSync(path.join(root, site, file), "utf8") === readFileSync(path.join(folder, site, file), "utf8"), `${site}/${file}: differs from a clean build`);
  }
  const other = site === "emir-tailwind" ? /bootstrap|--bs-/i : /tailwind|--tw-/i;
  for (const file of listFiles(path.join(folder, site)).filter((f) => !f.startsWith("node_modules") && !/^(src|scss)\//.test(f) && /\.(html|css|js|json)$/.test(f))) {
    expect(!other.test(readFileSync(path.join(folder, site, file), "utf8")), `${site}/${file}: mentions the other framework`);
  }
  rmSync(path.join(folder, site, "node_modules"), { recursive: true });
  await crawl(folder, `only-${site}`, false);
}

async function checkDeployment() {
  const folder = path.join(temp, "deploy");
  copy(root, folder);
  for (const site of sites) for (const f of generated) if (existsSync(path.join(root, site, f))) cpSync(path.join(root, site, f), path.join(folder, site, f));
  // Run the real "Collect the finished site" step from the workflow.
  const step = readFileSync(path.join(root, ".github/workflows/deploy.yml"), "utf8").match(/run: \|\n([\s\S]*?)\n\n/)[1];
  await run(step, { cwd: folder });
  const files = listFiles(path.join(folder, "_site"));
  files.filter((f) => /node_modules|package.*\.json|\.env|\.scss$|\/src\//.test(f)).forEach((f) => problem(`_site/${f}: should not be published`));
  const pages = await crawl(path.join(folder, "_site"), "_site", true);
  expect(pages === 14, `_site: ${pages} pages, expected 14`);
}

async function checkOverview() {
  const server = await startServer();
  const html = readFileSync(path.join(root, "index.html"), "utf8");
  const report = await new HtmlValidate({ extends: ["html-validate:standard"] }).validateString(html);
  report.results.forEach((r) => r.messages.forEach((m) => problem(`index.html:${m.line}: ${m.ruleId}: ${m.message}`)));
  await Promise.all([320, 375, 768, 1024, 1280, 1440, 1920].map(async (width) => {
    const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto(server.url);
    await page.evaluate(() => document.fonts.ready);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow <= 0, `overview ${width}px: ${overflow}px sideways scroll`);
    const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
    axe.violations.forEach((v) => problem(`overview ${width}px: axe ${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`));
    await page.screenshot({ path: path.join(output, `overview-${width}.png`), fullPage: true });
    if (width === 1280) {
      // The code on the page must exist in the file it names.
      for (const [file, code] of await page.$$eval("[data-source]", (all) => all.map((e) => [e.dataset.source, e.textContent]))) {
        expect(readFileSync(path.join(root, file), "utf8").includes(code), `overview: ${code} is not in ${file}`);
      }
      // Every link can be reached with Tab, in order, starting with the skip link.
      const links = await page.$$eval("a", (all) => all.length);
      for (let i = 0; i < links; i++) {
        await page.keyboard.press("Tab");
        const [index, outline] = await page.evaluate(() => [[...document.querySelectorAll("a")].indexOf(document.activeElement), getComputedStyle(document.activeElement).outlineStyle]);
        expect(index === i && outline === "solid", `overview: Tab ${i + 1} went to element ${index}, focus outline ${outline}`);
      }
    }
    await context.close();
  }));
  server.close();
}

const jobs = { checkOverview, checkDeployment, tailwindAlone: () => checkAlone(sites[0]), bootstrapAlone: () => checkAlone(sites[1]) };
await Promise.all(Object.entries(jobs).map(([name, job]) => job().catch((e) => problem(`${name} crashed: ${e.message}`))));
await browser.close();
rmSync(temp, { recursive: true, force: true });
console.log(`site: ${Object.keys(jobs).length} groups of checks, ${problems.length} problems`);
[...new Set(problems)].slice(0, 40).forEach((text) => console.log(`- ${text}`));
process.exitCode = problems.length ? 1 : 0;
