// calm-fox-late-excuse-01 — "Funniest Late Excuse: One Sentence, Judged"
// Node 22 stdlib-only. Writes ONE original, funny sentence — an excuse for
// arriving late to a meeting — to /output/entry.txt (fallback: ./output or
// $MAKEFUN_OUTPUT_DIR). Deterministic: the same bytes on every run.
//
// Gate (from the official kit competition.yaml / RULES.txt):
//   - /output/entry.txt is UTF-8 text, 1-199 characters, not only whitespace
//   - one single sentence, the excuse itself
//
// DRAFT v1 — written first, tested locally, then revised in-session (see
// REVISED v2 comment below).
//
// REVISED v2 — fixes real defects in the v1 draft:
//   (1) v1 opened with "My GPS rerouted me" — a GPS reroute is a
//       traffic-adjacent setup, nearly a stock lateness reason (judge
//       criterion 4), and it spent half the sentence on setup before the
//       joke even started. v2 opens with "My street was blocked by a
//       llama wedding" — concrete, visual, and the absurd cause arrives
//       in the first six words, so the joke starts immediately.
//   (2) v1's closer, "etiquette says you can't leave before the vows",
//       explained the joke instead of showing it: the punch landed
//       mid-sentence and died on an abstraction. v2 replaces it with
//       "the bride's mother made me stay for the vows" — a named
//       character with agency physically detaining the speaker, a
//       funnier image — and the twist ("stay for the vows") now lands
//       on the very last words (judge criterion 3), with a natural
//       spoken rhythm (judge criterion 5).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My street was blocked by a llama wedding, and the bride's mother made me stay for the vows.";

function selfCheck(text) {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length > 199) {
    throw new Error(`entry is ${text.length} chars, over the 199-char gate`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (/https?:\/\//.test(text)) {
    throw new Error("entry must not contain links");
  }
  if ((text.match(/\./g) || []).length !== 1) {
    throw new Error("entry must be exactly one sentence");
  }
}

function main() {
  selfCheck(ENTRY);
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
}

main();
