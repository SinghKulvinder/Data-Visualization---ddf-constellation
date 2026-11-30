// Builds the single-file site: node build.js  ->  index.html
// 1) re-runs data/verify.js so every story number is recomputed from the dataset
// 2) inlines the dataset and the verified figures into the page
const fs = require("fs");
const { execFileSync } = require("child_process");
execFileSync("node", ["data/verify.js"], { cwd: __dirname, stdio: "ignore" });
const data = fs.readFileSync(__dirname + "/data/ddf_network.json", "utf8");
const verified = fs.readFileSync(__dirname + "/data/verified_figures.json", "utf8");
const tpl = fs.readFileSync(__dirname + "/src/index.template.html", "utf8");
if (data.includes("</") || verified.includes("</")) throw new Error("Unsafe sequence in data");
const html = tpl
  .replace("/*DATA*/", data.trim())
  .replace('<script id="data"', `<script>window.__VERIFIED__ = ${verified.trim()};</script>\n<script id="data"`);
fs.writeFileSync(__dirname + "/index.html", html);
console.log("index.html written,", (html.length / 1024).toFixed(1), "KB");
