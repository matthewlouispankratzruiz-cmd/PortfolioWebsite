import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
const root = resolve("dist");
createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(
      new URL(req.url, "http://localhost").pathname,
    );
    let file = resolve(root, "." + path);
    if (file !== root && !file.startsWith(root + sep)) throw Error();
    if (!extname(file)) file = resolve(file, "index.html");
    const data = await readFile(file);
    if (extname(file) === ".mp4") {
      res.setHeader("Content-Type", "video/mp4");
      res.setHeader("Accept-Ranges", "bytes");
      const range = req.headers.range?.match(/^bytes=(\d+)-(\d*)$/);
      if (range) {
        const start = Number(range[1]);
        const end = Math.min(
          Number(range[2] || data.length - 1),
          data.length - 1,
        );
        if (start > end) {
          res.writeHead(416, { "Content-Range": `bytes */${data.length}` });
          return res.end();
        }
        res.writeHead(206, {
          "Content-Range": `bytes ${start}-${end}/${data.length}`,
          "Content-Length": end - start + 1,
        });
        return res.end(data.subarray(start, end + 1));
      }
      res.setHeader("Content-Length", data.length);
      return res.end(data);
    }
    res.writeHead(200, {
      "Content-Type":
        {
          ".html": "text/html; charset=utf-8",
          ".webp": "image/webp",
          ".js": "text/javascript; charset=utf-8",
          ".svg": "image/svg+xml",
          ".vtt": "text/vtt; charset=utf-8",
          ".css": "text/css",
        }[extname(file)] || "application/octet-stream",
    });
    res.end(data);
  } catch {
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    res.end(
      await readFile(resolve(root, "404.html")).catch(() => "Page not found"),
    );
  }
}).listen(4173, "127.0.0.1", () =>
  console.log("Portfolio at http://127.0.0.1:4173"),
);
