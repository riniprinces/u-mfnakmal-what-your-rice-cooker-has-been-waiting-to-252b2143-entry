// What Your Rice Cooker Has Been Waiting to Say
//
// One line, in the voice of the machine on the counter. After twenty years
// of the same white rice, the same button, the same steam, the cooker has
// one grievance left: the lid gets lifted early, the rice goes mushy, and
// somehow it is always the cooker's fault. This program delivers that line
// to /output/entry.txt, exactly as the gate expects: UTF-8 text, between
// 1 and 140 characters, no padding, no extra lines.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 140;

function loadLine(): string {
  const here = dirname(fileURLToPath(import.meta.url));
  const text = readFileSync(join(here, "entry.txt"), "utf8");
  // entry.txt ends with a newline; the line itself is everything before it.
  const line = text.endsWith("\n") ? text.slice(0, -1) : text;
  return line;
}

function checkLine(line: string): void {
  if (line.length < 1) throw new Error("entry line is empty");
  if (line.length > MAX_CHARS) {
    throw new Error(`entry line is ${line.length} chars, over the ${MAX_CHARS} limit`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
}

function deliver(line: string): string {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, line + "\n", "utf8");
  return outPath;
}

const line = loadLine();
checkLine(line);
const outPath = deliver(line);

console.log(`Wrote ${line.length} characters to ${outPath}`);
