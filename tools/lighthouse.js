// Measures the site with Lighthouse: node lighthouse.js (takes about a minute and a half)
// One measurement at a time, because two at once would slow each other down.
// The two versions take turns, and the middle (median) result is kept.
// Close other heavy programs first. Saves lighthouse-results.json.
import { execFile } from "node:child_process";
import { writeFileSync } from "node:fs";
import path from "node:path";
import { promisify } from "node:util";
import { launch } from "chrome-launcher";
import lighthouse, { desktopConfig } from "lighthouse";
import { startServer } from "./server.js";

const RUNS = 3;
const server = await startServer();
const chrome = await launch({ chromeFlags: ["--headless=new"] });
const median = (list) => [...list].sort((a, b) => a - b)[Math.floor(list.length / 2)];
let about;

async function measure(page, device) {
  const { lhr } = await lighthouse(server.url + page, { port: chrome.port, logLevel: "error" }, device === "desktop" ? desktopConfig : undefined);
  if (lhr.runtimeError) throw new Error(`${page}: ${lhr.runtimeError.message}`);
  about = { lighthouse: lhr.lighthouseVersion, chrome: lhr.environment.hostUserAgent.match(/Chrome\/(\d+)/)[1] };
  const score = (name) => Math.round(lhr.categories[name].score * 100);
  const value = (name) => lhr.audits[name].numericValue;
  return {
    performance: score("performance"), accessibility: score("accessibility"), bestPractices: score("best-practices"), seo: score("seo"),
    fcp: value("first-contentful-paint"), lcp: value("largest-contentful-paint"), tbt: value("total-blocking-time"), cls: value("cumulative-layout-shift"), bytes: value("total-byte-weight"),
    failed: Object.values(lhr.audits).filter((a) => a.score === 0 && a.scoreDisplayMode === "binary").map((a) => a.id),
  };
}

const landing = {};
for (const device of ["mobile", "desktop"]) {
  const runs = { "emir-tailwind": [], "emir-bootstrap": [] };
  for (let i = 0; i < RUNS; i++) for (const site of Object.keys(runs)) runs[site].push(await measure(`${site}/`, device));
  landing[device] = {};
  for (const [site, list] of Object.entries(runs)) {
    landing[device][site] = Object.fromEntries(Object.keys(list[0]).filter((k) => k !== "failed").map((k) => [k, median(list.map((r) => r[k]))]));
    landing[device][site].performanceRuns = list.map((r) => r.performance);
    landing[device][site].failed = [...new Set(list.flatMap((r) => r.failed))];
  }
}
// The other pages are checked at the same time, each in its own Chrome. That
// makes the speed unreliable, so only the results that do not depend on it are kept.
const others = {};
await Promise.all(["", "learning-guide/", "learning-guide/chapter-5.html", "learning-guide/chapter-6.html", "emir-tailwind/listamadurinn.html", "emir-bootstrap/listamadurinn.html"].map(async (page) => {
  const command = path.join(import.meta.dirname, "node_modules/.bin/lighthouse");
  const { stdout } = await promisify(execFile)(command, [server.url + page, "--output=json", "--quiet", "--chrome-flags=--headless=new"], { maxBuffer: 1e8 });
  const { categories, audits } = JSON.parse(stdout);
  const score = (name) => Math.round(categories[name].score * 100);
  others[page || "index.html"] = { accessibility: score("accessibility"), bestPractices: score("best-practices"), seo: score("seo"), cls: audits["cumulative-layout-shift"].numericValue };
}));

chrome.kill();
server.close();
const result = { date: new Date().toISOString().slice(0, 10), ...about, runs: RUNS, landing, others };
writeFileSync(path.join(import.meta.dirname, "lighthouse-results.json"), `${JSON.stringify(result, null, 2)}\n`);
console.log(JSON.stringify(result, null, 1));
