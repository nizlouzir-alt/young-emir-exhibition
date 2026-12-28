// Compares the screenshots of both versions, pixel by pixel.
// Run check.js for both versions first: it takes the screenshots.
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";

const output = path.join(import.meta.dirname, "output");
const read = async (site, file) => PNG.sync.read(await readFile(path.join(output, site, file)));
await mkdir(path.join(output, "difference"), { recursive: true });

const files = (await readdir(path.join(output, "emir-tailwind"))).filter((f) => f.endsWith(".png"));
files.sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
for (const file of files) {
  const [a, b] = await Promise.all([read("emir-tailwind", file), read("emir-bootstrap", file)]);
  if (a.width !== b.width || Math.abs(a.height - b.height) > 1) {
    console.log(`${file}: size differs: Tailwind ${a.width}x${a.height}, Bootstrap ${b.width}x${b.height}`);
    process.exitCode = 1;
    continue;
  }
  // One pixel in height can come from rounding: compare the part they share.
  const height = Math.min(a.height, b.height);
  const size = a.width * height * 4;
  const difference = new PNG({ width: a.width, height });
  const count = pixelmatch(a.data.subarray(0, size), b.data.subarray(0, size), difference.data, a.width, height, { threshold: 0.1 });
  await writeFile(path.join(output, "difference", file), PNG.sync.write(difference));
  console.log(`${file}: ${count} different pixels (${((100 * count) / (a.width * height)).toFixed(3)}%)${a.height === b.height ? "" : ", heights differ by 1 pixel"}`);
}
