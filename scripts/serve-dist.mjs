import { readFile, stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";

const mime = {
  ".html": "text/html; charset=utf-8",
  ".xml": "application/xml",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".woff2": "font/woff2",
};

// Capture always starts from the original Vite shell. Verification serves only files on disk.
export async function serveDist({ shell } = {}) {
  const host = "127.0.0.1";
  const server = createServer(async (request, response) => {
    try {
      const { pathname, search } = new URL(request.url, `http://${host}`);
      const path = normalize(decodeURIComponent(pathname)).replace(/^[/\\]+/, "");
      const file = join("dist", path);
      if (shell && pathname.endsWith("/")) {
        response.setHeader("content-type", mime[".html"]);
        response.end(shell);
        return;
      }
      if (!pathname.endsWith("/") && (await stat(file)).isDirectory()) {
        response.writeHead(301, { location: `${pathname}/${search}` });
        response.end();
        return;
      }
      const target = pathname.endsWith("/") ? join(file, "index.html") : file;
      const body = await readFile(target);
      response.setHeader("content-type", mime[extname(target)] ?? "application/octet-stream");
      response.end(body);
    } catch (error) {
      if (error.code === "ENOENT" || error.code === "ENOTDIR") {
        response.writeHead(404, { "content-type": mime[".html"] });
        response.end(await readFile("dist/404.html").catch(() => "Not found"));
      } else {
        response.writeHead(500);
        response.end(error.message);
      }
    }
  });
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, host, resolve);
  });
  return { server, origin: `http://${host}:${server.address().port}` };
}
