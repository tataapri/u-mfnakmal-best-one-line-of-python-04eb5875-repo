import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line of Python that draws a Sierpinski triangle with a single
// bitwise AND: a cell is filled exactly when x & y == 0, so the fractal
// falls out of the binary structure of the coordinates — no recursion,
// no library, just the fact that two numbers share no set bit exactly
// when their binary expansions never overlap in a 1.
const entry =
  "print('\\n'.join(''.join('*' if x & y == 0 else ' ' for x in range(32)) for y in range(32)))";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
