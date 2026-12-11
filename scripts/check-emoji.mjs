import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.cwd();
const roots = ["src", "public"];
const extraFiles = ["README.md"];
const extensions = new Set([".ts", ".tsx", ".css", ".md", ".txt", ".json", ".svg"]);
const emoji = /\p{Extended_Pictographic}/u;

/** @type {Array<{file: string, line: number, text: string}>} */
const hits = [];

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    if (entry === "node_modules" || entry === ".next" || entry === ".git") continue;
    const full = join(dir, entry);
    const info = statSync(full);
    if (info.isDirectory()) {
      walk(full);
      continue;
    }
    const dot = entry.lastIndexOf(".");
    const ext = dot === -1 ? "" : entry.slice(dot).toLowerCase();
    if (!extensions.has(ext)) continue;
    scan(full);
  }
}

function scan(file) {
  const text = readFileSync(file, "utf8");
  text.split(/\r?\n/).forEach((line, index) => {
    if (emoji.test(line)) {
      hits.push({
        file: relative(root, file).replaceAll("\\", "/"),
        line: index + 1,
        text: line.trim().slice(0, 120),
      });
    }
  });
}

for (const dir of roots) {
  try {
    if (statSync(join(root, dir)).isDirectory()) walk(join(root, dir));
  } catch {
    // directory not present yet
  }
}

for (const file of extraFiles) {
  try {
    statSync(join(root, file));
    scan(join(root, file));
  } catch {
    // file not present yet
  }
}

if (hits.length > 0) {
  for (const hit of hits) {
    console.error(`${hit.file}:${hit.line}  ${hit.text}`);
  }
  console.error(`\nEmoji guard failed: ${hits.length} match(es). Remove them.`);
  process.exit(1);
}

console.log("Emoji guard passed: no Extended_Pictographic characters found.");
