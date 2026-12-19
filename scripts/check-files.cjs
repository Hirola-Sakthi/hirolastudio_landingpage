const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
let checked = 0;

function checkReference(value, directory) {
  if (!value || /^(?:data:|https?:|mailto:|tel:|#|\/\/)/.test(value)) return;
  const local = decodeURIComponent(value.split(/[?#]/)[0]);
  const target = path.resolve(directory, local);
  if (!target.startsWith(root + path.sep) || !fs.existsSync(target)) {
    throw new Error(`Missing local asset: ${value}`);
  }
  checked++;
}

for (const match of html.matchAll(
  /\b(?:src|data-src|poster)="([^"]+)"|<link\b[^>]*href="([^"]+)"/g,
)) {
  checkReference(match[1] || match[2], root);
}
for (const match of fs
  .readFileSync(path.join(root, "css/styles.css"), "utf8")
  .matchAll(/url\(\s*["']?([^)"']+)/g)) {
  checkReference(match[1].trim(), path.join(root, "css"));
}
const ids = [...html.matchAll(/(?<![\w-])id="([^"]+)"/g)].map(
  (match) => match[1],
);
if (new Set(ids).size !== ids.length) throw new Error("Duplicate element IDs");
for (const match of html.matchAll(/href="#([^"]+)"/g)) {
  if (!ids.includes(match[1]))
    throw new Error(`Missing section anchor: #${match[1]}`);
}
for (const file of fs
  .readdirSync(path.join(root, "js"))
  .filter((file) => file.endsWith(".js"))) {
  new vm.Script(fs.readFileSync(path.join(root, "js", file), "utf8"), {
    filename: file,
  });
}
if (/Section previews|preview-card|<iframe/i.test(html))
  throw new Error("The landing page must contain the sections directly");
console.log(
  `Validated one landing page, ${ids.length} unique IDs, ${checked} asset references, and all JavaScript files.`,
);
