// News image entry for 5 December 2026: places the bundled front page
// into the output directory. Deterministic, no network, no clock.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const bundled = join(here, "entry.png");
const target = join(outDir, "entry.png");

// Refuse to ship a missing or oversized image instead of failing quietly.
const bundledSize = statSync(bundled).size;
if (bundledSize === 0 || bundledSize > 1048576) {
  throw new Error(`bundled entry.png has unexpected size ${bundledSize}`);
}
mkdirSync(outDir, { recursive: true });
copyFileSync(bundled, target);

// Confirm the copy matches byte for byte so a short write never slips by.
if (!readFileSync(bundled).equals(readFileSync(target))) {
  throw new Error("written entry.png does not match the bundled image");
}
