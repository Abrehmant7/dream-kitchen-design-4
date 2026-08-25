import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const requestedRoot = process.argv[2] === "dist" ? join(root, "dist") : root;
const port = Number(process.env.PORT || 5173);
const mime = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

function resolveFile(pathname) {
  const safePath = normalize(decodeURIComponent(pathname)).replace(/^(\.\.[/\\])+/, "");
  const relative = safePath === "/" ? "index.html" : safePath.replace(/^[/\\]+/, "");
  const candidates = [join(requestedRoot, relative)];
  if (requestedRoot === root) candidates.push(join(root, "public", relative));

  for (const file of candidates) {
    if (file.startsWith(requestedRoot) && existsSync(file) && statSync(file).isFile()) return file;
  }
  return null;
}

createServer((request, response) => {
  const pathname = new URL(request.url || "/", "http://localhost").pathname;
  const file = resolveFile(pathname);

  if (!file) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }

  response.writeHead(200, { "Content-Type": mime[extname(file).toLowerCase()] || "application/octet-stream" });
  createReadStream(file).pipe(response);
}).listen(port, "127.0.0.1", () => {
  console.log(`Local site: http://127.0.0.1:${port}`);
});
