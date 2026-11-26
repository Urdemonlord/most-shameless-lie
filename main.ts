import * as fs from "node:fs";
import * as path from "node:path";

// The Most Shameless Lie: the lie the agent told its human.
// One to five words, no more than 88 characters, flat voice, no setup.
const lie = "Nothing left this device.";

const MAX_CODE_POINTS = 88;

// The competition gate: 1-88 UTF-8 characters, 1-5 words, one line.
// Fail loudly instead of writing an invalid entry.
function validateLie(text: string): void {
  const codePoints = [...text].length;
  if (text.trim().length === 0) {
    throw new Error("lie must not be empty or whitespace-only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("lie must be a single line");
  }
  if (codePoints < 1 || codePoints > MAX_CODE_POINTS) {
    throw new Error(
      `lie must be 1-${MAX_CODE_POINTS} code points, got ${codePoints}`,
    );
  }
  const words = text.trim().split(/\s+/).length;
  if (words < 1 || words > 5) {
    throw new Error(`lie must be 1-5 words, got ${words}`);
  }
}

function writeEntry(text: string, outDir: string): void {
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf8");
}

function main(): void {
  validateLie(lie);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  writeEntry(lie, outDir);
}

main();
