import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { dirname, join, normalize, relative } from "node:path";

const root = process.cwd();
const exportedPaths = Object.keys(
  JSON.parse(readFileSync(join(root, "package.json"), "utf8")).exports,
).map((key) => (key === "." ? "chronia" : `chronia/${key.slice(2)}`));

function markdownFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return markdownFiles(path);
    return path.endsWith(".md") ? [path] : [];
  });
}

function withoutCodeBlocks(text) {
  return text.replace(/^```[\s\S]*?^```/gm, "").replace(/`[^`\n]*`/g, "");
}

function headingSlugs(path) {
  const counts = new Map();
  const slugs = new Set();
  for (const [, heading] of withoutCodeBlocks(
    readFileSync(path, "utf8"),
  ).matchAll(/^#{1,6}\s+(.+?)\s*#*$/gm)) {
    const base = heading
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s_-]/gu, "")
      .replace(/\s/g, "-");
    const count = counts.get(base) ?? 0;
    counts.set(base, count + 1);
    slugs.add(count === 0 ? base : `${base}-${count}`);
  }
  return slugs;
}

const problems = [];
const files = [join(root, "README.md"), ...markdownFiles(join(root, "docs"))];

for (const file of files) {
  const text = readFileSync(file, "utf8");
  const where = relative(root, file);

  for (const [, target] of withoutCodeBlocks(text).matchAll(
    /\]\(([^)\s]+)\)/g,
  )) {
    if (/^[a-z]+:/i.test(target)) continue;
    const [pathPart, anchor] = target.split("#");
    const resolved = pathPart ? normalize(join(dirname(file), pathPart)) : file;
    if (!existsSync(resolved)) {
      problems.push(`${where}: link target not found: ${target}`);
    } else if (
      anchor &&
      resolved.endsWith(".md") &&
      !headingSlugs(resolved).has(anchor)
    ) {
      problems.push(`${where}: heading not found: ${target}`);
    }
  }

  for (const [, specifier] of text.matchAll(/from "(chronia(?:\/[^"]*)?)"/g)) {
    if (!exportedPaths.includes(specifier)) {
      problems.push(`${where}: import path not exported: ${specifier}`);
    }
  }
}

if (problems.length > 0) {
  console.error(problems.join("\n"));
  console.error(`\n${problems.length} documentation problem(s) found.`);
  process.exit(1);
}
