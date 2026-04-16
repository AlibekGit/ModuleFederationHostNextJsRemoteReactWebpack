const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const REMOVE = new Set(["node_modules", ".next", "dist", ".turbo"]);
const SKIP = new Set([".git"]);

function walk(dir) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    if (SKIP.has(entry.name)) continue;

    const full = path.join(dir, entry.name);
    if (REMOVE.has(entry.name)) {
      fs.rmSync(full, { recursive: true, force: true });
      console.log("removed", path.relative(ROOT, full));
      continue;
    }
    walk(full);
  }
}

walk(ROOT);
