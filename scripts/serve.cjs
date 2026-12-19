const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const port = Number(process.env.PORT || 8000);
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".png": "image/png",
  ".otf": "font/otf",
  ".ttf": "font/ttf",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
};

http
  .createServer((req, res) => {
    try {
      const pathname = decodeURIComponent(
        new URL(req.url, "http://localhost").pathname,
      );
      const parts = pathname.split("/").filter(Boolean);
      const legacy = {
        "/arch/": "#architecture",
        "/cali/": "#living",
        "/realtor/": "#home",
      };
      const oldPath = pathname.replace(/index\.html$/, "").replace(/\/?$/, "/");
      if (legacy[oldPath]) {
        res.writeHead(302, { Location: "/" + legacy[oldPath] }).end();
        return;
      }
      const allowed = ["index.html", "css", "js", "assets"];
      if (
        parts.some((part) => part.startsWith(".") || part.includes("\\")) ||
        (parts.length && !allowed.includes(parts[0]))
      ) {
        res.writeHead(404).end("Not found");
        return;
      }
      let filename = path.resolve(root, ...parts);
      if (filename !== root && !filename.startsWith(root + path.sep)) {
        res.writeHead(403).end("Forbidden");
        return;
      }
      if (fs.statSync(filename).isDirectory())
        filename = path.join(filename, "index.html");
      const stat = fs.statSync(filename);
      res.writeHead(200, {
        "Content-Type":
          types[path.extname(filename)] || "application/octet-stream",
        "Content-Length": stat.size,
      });
      if (req.method === "HEAD") res.end();
      else
        fs.createReadStream(filename)
          .on("error", () => res.destroy())
          .pipe(res);
    } catch {
      res.writeHead(404).end("Not found");
    }
  })
  .listen(port, "127.0.0.1", () => {
    console.log(`Landing page running at http://localhost:${port}`);
  })
  .on("error", (error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
