import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I knocked his glass off the table once — once — and now every cup in the house lives behind a wall like I'm a criminal.";

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
