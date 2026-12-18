import { mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const line =
  "Bug: my deleted photos stayed deleted after I emptied the trash to make room for them";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
const target = join(outDir, "entry.txt");
writeFileSync(target, line + "\n", "utf8");
chmodSync(target, 0o644);
