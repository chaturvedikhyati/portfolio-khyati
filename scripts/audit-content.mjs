import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.cwd();
const roots = ["src", "scripts", "public", "README.md", "PRD.md"];
const extensions = new Set([".ts", ".tsx", ".js", ".mjs", ".css", ".md", ".txt", ".json", ".svg", ".html"]);
const emoji = /\p{Extended_Pictographic}/u;

const thisFile = relative(root, join(root, "scripts", "audit-content.mjs")).replaceAll("\\", "/");
const selfCheck = (rel) => rel === thisFile;

/** Strings that must never ship. */
const forbidden = [
  { label: "old email", pattern: /khyatione2001/i },
  { label: "lorem ipsum", pattern: /lorem/i },
  { label: "todo marker", pattern: /\bTODO\b/ },
];

/** Allowed contexts for the word PLACEHOLDER. */
const placeholderAllowlist = [
  /PORTRAIT — public\/images\/khyati-portrait\.jpg/,
  /public\/images\/README\.txt/,
];

const findings = [];

function checkFile(file) {
  const text = readFileSync(file, "utf8");
  const rel = relative(root, file).replaceAll("\\", "/");

  text.split(/\r?\n/).forEach((line, index) => {
    const where = `${rel}:${index + 1}`;
    if (selfCheck(rel)) return;

    if (emoji.test(line)) {
      findings.push(`${where} emoji in: ${line.trim().slice(0, 100)}`);
    }

    for (const rule of forbidden) {
      if (rule.pattern.test(line)) {
        findings.push(`${where} forbidden ${rule.label}: ${line.trim().slice(0, 100)}`);
      }
    }

    if (/PLACEHOLDER/i.test(line)) {
      const allowed =
        placeholderAllowlist.some((pattern) => pattern.test(line)) ||
        rel === "public/images/README.txt" ||
        rel === "scripts/audit-content.mjs";
      if (!allowed) {
        findings.push(`${where} unexpected PLACEHOLDER: ${line.trim().slice(0, 100)}`);
      }
    }
  });
}

function walk(target) {
  const stat = statSync(target, { throwIfNoEntry: false });
  if (!stat) return;
  if (stat.isDirectory()) {
    for (const entry of readdirSync(target)) {
      if (["node_modules", ".next", ".git", ".vercel"].includes(entry)) continue;
      walk(join(target, entry));
    }
    return;
  }
  const dot = target.lastIndexOf(".");
  const ext = dot === -1 ? "" : target.slice(dot).toLowerCase();
  if (extensions.has(ext)) checkFile(target);
}

for (const target of roots) walk(join(root, target));

/* Every required fact must be present in the content file. */
const content = readFileSync(join(root, "src", "content", "site.ts"), "utf8");
const required = [
  "khyatichaturvedi2004@gmail.com",
  "+91 87553 39608",
  "tel:+918755339608",
  "https://github.com/chaturvedikhyati",
  "https://www.linkedin.com/in/khyati-chaturvedi-231b733a2/",
  "1RdoQaoZKrVPi16x0MMTheldv7UITIDwB",
  "1inOFTfhYNzUqhdwLoyV4K81PbDzQ3vup",
  "1geW_xoZ8QOtRgMqCFi4FQ4AWP8Q7G3se",
  "Sales-Forcasting",
  "Indian Institute of Technology Madras",
  "EduFutura Technologies Pvt. Ltd.",
];

for (const fact of required) {
  if (!content.includes(fact)) findings.push(`src/content/site.ts missing required value: ${fact}`);
}

const projectCount = (content.match(/^\s{4}slug: /gm) ?? []).length;
if (projectCount !== 5) {
  findings.push(`src/content/site.ts should define exactly 5 projects, found ${projectCount}`);
}

if (findings.length > 0) {
  for (const finding of findings) console.error(finding);
  console.error(`\nContent audit failed with ${findings.length} finding(s).`);
  process.exit(1);
}

console.log(`Content audit passed: ${required.length} required facts present, ${projectCount} projects verified.`);
