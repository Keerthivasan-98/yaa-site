// Runs after `next build`.
//
// Next.js 16 writes small "segment" files next to each page so links can preload the next page.
// The browser asks for them by a flat name, e.g.  /about/__next.about.__PAGE__.txt
// On Windows the export step writes them into a sub-folder instead (/about/__next.about/__PAGE__.txt)
// because of the backslash path separator, which makes every preload a 404.
// This script moves those files to the flat name. On macOS/Linux there is nothing to move.
import { promises as fs } from "node:fs";
import path from "node:path";

const OUT = path.resolve("out");
let moved = 0;

async function flatten(dir, prefix) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await flatten(full, `${prefix}.${entry.name}`);
    } else {
      await fs.rename(full, `${prefix}.${entry.name}`);
      moved++;
    }
  }
  await fs.rmdir(dir);
}

async function walk(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = path.join(dir, entry.name);
    if (entry.name.startsWith("__next.")) await flatten(full, full);
    else if (entry.name !== "_next" && entry.name !== "assets") await walk(full);
  }
}

try {
  await walk(OUT);
  console.log(moved ? `fix-export: flattened ${moved} segment file(s)` : "fix-export: nothing to fix");
} catch (err) {
  if (err.code === "ENOENT") console.log("fix-export: no ./out folder yet (run `next build` first)");
  else throw err;
}
