import { writeFileSync, mkdirSync } from "node:fs";

const entry =
  "2027: the crisis peaks when a man pays $18 for an egg and says, 'at least the Wi-Fi still works' — it doesn't.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry + "\n", "utf8");
console.log(entry);
