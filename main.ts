import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Chicken soup tastes like home when you crisp the skin in its own fat first — the pot sizzles, the broth turns golden, and suddenly everyone's setting the table unasked.";

function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) throw new Error(`gate: ${chars} chars outside 1-200`);
  if (text.trim().length === 0) throw new Error("gate: whitespace only");
  if (text.endsWith("\n")) throw new Error("gate: trailing newline");
}

assertGate(line);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
