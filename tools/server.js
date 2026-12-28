// A small web server for the tests. "/repo/" imitates the subpath that
// GitHub Pages uses, so wrong paths are found here and not after publishing.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import path from "node:path";

const project = path.resolve(import.meta.dirname, "..");
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".woff2": "font/woff2" };

export async function startServer(root = project) {
  const server = createServer(async (request, response) => {
    let file = decodeURIComponent(new URL(request.url, "http://x").pathname);
    if (file.endsWith("/")) file += "index.html";
    const full = path.join(root, file.replace(/^\/repo\//, ""));
    try {
      if (!file.startsWith("/repo/") || !full.startsWith(root)) throw new Error("outside");
      const body = await readFile(full);
      const type = types[path.extname(full)] ?? "application/octet-stream";
      // Text files are compressed, as they are on GitHub Pages.
      const zip = /text|svg/.test(type) && /gzip/.test(request.headers["accept-encoding"]);
      response.writeHead(200, { "content-type": type, ...(zip && { "content-encoding": "gzip" }) }).end(zip ? gzipSync(body) : body);
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  return { url: `http://127.0.0.1:${server.address().port}/repo/`, close: () => server.close() };
}
