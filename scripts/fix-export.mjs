// Next's static export joins prefetch segment paths with the OS separator, so on
// Windows `__next.tools.roi.__PAGE__.txt` is written as `__next.tools\roi\__PAGE__.txt`
// and the client router's prefetch requests 404. Flatten them back to dotted names.
import { readdir, rename, rm, stat } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = fileURLToPath(new URL("../out", import.meta.url));

async function filesIn(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) => (entry.isDirectory() ? filesIn(join(dir, entry.name)) : [join(dir, entry.name)])),
  );
  return nested.flat();
}

async function walk(dir) {
  let fixed = 0;
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = join(dir, entry.name);
    if (!entry.name.startsWith("__next.")) {
      if (entry.name !== "_next") fixed += await walk(full);
      continue;
    }
    for (const file of await filesIn(full)) {
      await rename(file, join(dir, relative(dir, file).split(sep).join(".")));
      fixed += 1;
    }
    await rm(full, { recursive: true, force: true });
  }
  return fixed;
}

try {
  await stat(outDir);
} catch {
  process.exit(0);
}

const fixed = await walk(outDir);
if (fixed) console.log(`fix-export: flattened ${fixed} prefetch segment file(s)`);
