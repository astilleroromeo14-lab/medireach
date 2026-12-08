// Minimal local preview server for dist/.
import http from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "dist");
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8" };
const port = Number(process.env.PORT) || 4173;

http.createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (p.endsWith("/")) p += "index.html";
    const file = path.join(dist, path.normalize(p));
    if (!file.startsWith(dist + path.sep)) throw new Error("outside");
    const data = await readFile(file);
    res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream" }).end(data);
  } catch {
    const data = await readFile(path.join(dist, "404.html"), "utf8").then((h) => h.replace("<head>", '<head><base href="/">')).catch(() => "Not found");
    res.writeHead(404, { "Content-Type": types[".html"] }).end(data);
  }
}).listen(port, "127.0.0.1", () => console.log(`MediReach website: http://localhost:${port}`));
