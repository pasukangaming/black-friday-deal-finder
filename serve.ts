// Deal Scout — a tiny static server for app/ (Node 22, standard library
// only), so the site can be run locally without a build step:
//   node serve.ts            serves app/ on http://localhost:8080
//   node serve.ts --port 9000
// It sends the MIME types a browser needs, refuses any path outside app/,
// and otherwise does nothing clever. This is a development convenience,
// not a web server for the internet.

import { createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("./app", import.meta.url)));
const args = process.argv.slice(2);
const portIndex = args.indexOf("--port");
const wanted = portIndex === -1 ? 8080 : Number(args[portIndex + 1]);
const port = Number.isInteger(wanted) && wanted > 0 && wanted < 65536 ? wanted : 8080;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
};

const server = createServer((request, response) => {
  const rawPath = decodeURIComponent(new URL(request.url ?? "/", "http://localhost").pathname);
  const cleaned = normalize(join(sep, rawPath)).replace(/^[/\\]+/, "");
  const filePath = join(root, cleaned === "" ? "index.html" : cleaned);
  if (!filePath.startsWith(root + sep) && filePath !== root) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }
  let target = filePath;
  try {
    if (statSync(target).isDirectory()) target = join(target, "index.html");
  } catch {
    response.writeHead(404);
    response.end("Not found");
    return;
  }
  try {
    statSync(target);
  } catch {
    response.writeHead(404);
    response.end("Not found");
    return;
  }
  response.writeHead(200, { "Content-Type": MIME[extname(target)] ?? "application/octet-stream" });
  createReadStream(target).pipe(response);
});

server.listen(port, () => {
  console.log(`Deal Scout serving app/ at http://localhost:${port}`);
});
