// Compares hover, focus and open states in both versions, pixel by pixel.
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright-core";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";

const root = path.resolve(import.meta.dirname, "..");
const browser = await chromium.launch({ channel: "chrome", args: ["--allow-file-access-from-files"] });

const hover = (selector) => async (page) => {
  const element = page.locator(selector).first();
  await element.scrollIntoViewIfNeeded();
  await element.hover();
};
const tab = (times) => async (page) => {
  for (let i = 0; i < times; i++) await page.keyboard.press("Tab");
};
const landing = "index.html";
const privacy = "listamadurinn.html";

// name: [page, viewport width, what to do before the screenshot]
const states = {
  "hover: primary button": [landing, 1280, hover('main a:has-text("Skipuleggja heimsókn")')],
  "hover: text button": [landing, 1280, hover('main a:has-text("Skoða í nærmynd")')],
  "hover: secondary button": [landing, 1280, hover('a:has-text("Meira um listamanninn")')],
  "hover: navigation link": [landing, 1280, hover('header nav a:has-text("Heimsókn")')],
  "hover: choice": [landing, 1280, hover('label:has-text("Teiknistund")')],
  "hover: chosen choice": [landing, 1280, hover('#heimsokn label:has-text("Leiðsögn")')],
  "hover: menu button": [landing, 375, hover("header button")],
  "hover: footer link": [landing, 1280, hover("footer a")],
  "focus: skip link": [landing, 375, tab(1)],
  "focus: wordmark": [landing, 1280, tab(2)],
  "focus: navigation link": [landing, 1280, tab(3)],
  "focus: primary button": [landing, 1280, tab(7)],
  "focus: footer link": [landing, 1280, (page) => page.locator("footer a").first().focus()],
  "focus: choice": [landing, 1280, async (page) => {
    await page.locator("#nafn").focus();
    await page.keyboard.press("Tab");
  }],
  "hover: painting": [landing, 1280, hover("main section img")],
  "close-up: book": [landing, 1280, async (page) => {
    await page.locator("label:has-text('Bókin')").click();
    await page.mouse.move(0, 0);
  }],
  "form: error": [landing, 1280, async (page) => {
    await page.locator("form button").click();
    await page.mouse.move(0, 0);
    await page.locator("#heimsokn").evaluate((e) => e.scrollIntoView());
  }],
  "menu: open": [landing, 375, async (page) => {
    await tab(3)(page);
    await page.keyboard.press("Enter");
  }],
  "question: open": [privacy, 1280, async (page) => {
    await page.getByText("Hvar er málverkið í raun og veru?").click();
    await page.mouse.move(0, 0);
  }],
};

async function screenshot(site, [file, width, act]) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto(pathToFileURL(path.join(root, site, file)).href);
  await page.evaluate(() => document.fonts.ready);
  await act(page);
  await page.waitForTimeout(400); // Let the colour transitions finish.
  const image = PNG.sync.read(await page.screenshot());
  await context.close();
  return image;
}

const queue = Object.entries(states);
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let item; (item = queue.shift()); ) {
      const [name, state] = item;
      const [a, b] = await Promise.all(["emir-tailwind", "emir-bootstrap"].map((site) => screenshot(site, state)));
      const count = pixelmatch(a.data, b.data, undefined, a.width, a.height, { threshold: 0.1 });
      console.log(`${name}: ${count} different pixels`);
      if (count > 50) process.exitCode = 1;
    }
  }),
);
await browser.close();
