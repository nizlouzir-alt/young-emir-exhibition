// Takes the pictures of the components for the learning guide.
// Both versions look the same (see compare.js), so one picture is enough.
import { writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright-core";

const root = path.resolve(import.meta.dirname, "..");
const guide = path.join(root, "learning-guide");
const browser = await chromium.launch({ channel: "chrome", args: ["--allow-file-access-from-files"] });
const landing = "index.html";
const privacy = "listamadurinn.html";
const openMenu = (page) => page.locator("header button").click();
const openQuestion = (page) => page.getByText("Hvar er málverkið í raun og veru?").click();

// ---------- Pictures that show what a concept is about ----------
// frame(...) draws a frame around the thing being explained.
const frame = (selector, step, offset = 5) => async (page) => {
  if (step) await step(page);
  await page.addStyleTag({ content: `${selector} { outline: 4px solid #c4005e !important; outline-offset: ${offset}px !important; position: relative; z-index: 1; }` });
};
// tint(...) colours the padding at the sides, so the empty space is visible.
const tint = (selector, size) => (page) =>
  page.addStyleTag({ content: `${selector} { box-shadow: inset ${size}px 0 #ff9ec7, inset -${size}px 0 #ff9ec7 !important; }` });
const BS = "emir-bootstrap";
const hero = "main > section:nth-of-type(1)";
const columns = `${hero} > div > div`;
const keyboard = async (page) => {
  await page.locator("#nafn").focus();
  await page.keyboard.press("Tab");
};

// file name: [page, viewport width, selector, extra step, options]
const previews = {
  "navbar.jpg": [landing, 1280, "header"],
  "menu.jpg": [landing, 375, "header", openMenu],
  "hero.jpg": [landing, 1280, "main > section:nth-of-type(1)"],
  "buttons.jpg": [landing, 1280, "main > section:nth-of-type(1) div:has(> a.btn)"],
  "cards.jpg": [landing, 1280, "#skodun"],
  "closeup.jpg": [landing, 1280, "#naermynd", (page) => page.locator("label:has-text('Bókin')").click()],
  "photos.jpg": [landing, 1280, "main > section:nth-of-type(5)"],
  "form.jpg": [landing, 1280, "#heimsokn"],
  "questions.jpg": [privacy, 1280, "section:has(#spurningar-titill)", openQuestion],
  "footer.jpg": [landing, 1280, "footer"],

  "show-button.jpg": [landing, 1280, "div:has(> a.btn-secondary)", frame("a.btn-secondary"), { space: 24 }],
  "show-card.jpg": [landing, 1280, "#skodun ol", frame("#skodun li:first-child"), { space: 24 }],
  "show-cards.jpg": [landing, 1280, "#skodun ol", frame("#skodun li"), { space: 24 }],
  "show-buttons.jpg": [landing, 1280, `${hero} div:has(> a.btn)`, frame(`${hero} a.btn`, null, 0), { space: 10 }],
  "show-section.jpg": [landing, 1280, "#naermynd", (page) => page.addStyleTag({ content: "#naermynd { outline: 6px solid #ff5fa8; outline-offset: -6px; }" })],
  "show-heading.jpg": [landing, 1280, "#skodun", frame("#skodun-titill")],
  "show-colour.jpg": [landing, 1280, "main > section:nth-of-type(4) ul", frame("main > section:nth-of-type(4) li:first-child > span:first-child"), { space: 24 }],
  "show-spacing.jpg": [landing, 1280, "header", tint("header > div", 80)],
  "show-phone.jpg": [landing, 375, hero, frame(columns, null, 2)],
  "show-wide.jpg": [landing, 1280, hero, frame(columns, null, 2)],
  "show-states.jpg": [landing, 1280, "#heimsokn fieldset", keyboard, { space: 24 }],
  "show-container.jpg": [landing, 1280, "#skodun", tint("#skodun > div", 80), { site: BS }],
  "show-columns.jpg": [landing, 1280, hero, frame(`${hero} .col-lg-6`), { site: BS }],
  "show-accordion.jpg": [privacy, 1280, ".accordion", frame(".accordion-item:first-child", openQuestion, 0), { site: BS, space: 12 }],
  "show-text-button.jpg": [landing, 1280, `${hero} div:has(> a.btn)`, (page) => page.locator(`${hero} .btn-text`).hover(), { site: BS, space: 10, pointer: true }],
  "show-menu.jpg": [landing, 375, "header", frame(".navbar-toggler", openMenu), { site: BS }],
};

const sizes = {};
await Promise.all(
  Object.entries(previews).map(async ([file, [html, width, selector, step, { site = "emir-tailwind", space = 0, pointer = false } = {}]]) => {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
    await page.goto(pathToFileURL(path.join(root, site, html)).href);
    await page.evaluate(async () => {
      await document.fonts.ready;
      const images = [...document.images];
      images.forEach((image) => (image.loading = "eager"));
      await Promise.all(images.map((image) => image.decode()));
    });
    if (step) await step(page);
    if (!pointer) {
      await page.mouse.move(0, 0);
      // Back to the top, so the sticky header does not cover the picture.
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    }
    await page.waitForTimeout(400);
    // "space" keeps some room around the part, so the frame is not cut off.
    const box = await page.locator(selector).first().evaluate((e) => {
      const r = e.getBoundingClientRect();
      return { x: r.x + scrollX, y: r.y + scrollY, width: r.width, height: r.height };
    });
    const clip = { x: Math.max(0, box.x - space), y: box.y - space, width: Math.min(width, box.width + 2 * space), height: box.height + 2 * space };
    const image = await page.screenshot({ fullPage: true, clip, type: "jpeg", quality: 82, path: path.join(guide, "assets", file) });
    // The size is stored in the picture itself: look for the JPEG frame header.
    let i = 2;
    while (![0xc0, 0xc2].includes(image[i + 1])) i += 2 + image.readUInt16BE(i + 2);
    sizes[file] = { width: image.readUInt16BE(i + 7), height: image.readUInt16BE(i + 5) };
    await page.close();
  }),
);
await browser.close();
const sorted = Object.fromEntries(Object.keys(previews).map((file) => [file, sizes[file]]));
writeFileSync(path.join(guide, "src", "previews.json"), `${JSON.stringify(sorted, null, 2)}\n`);
console.log(`${Object.keys(sorted).length} pictures saved`);
