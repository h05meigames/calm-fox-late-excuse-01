// calm-fox-late-excuse-01 — rebuild v1
// Bounty: funniest one-sentence late excuse (u-calm-fox-70-9340).
// This entrypoint is plain Node 22 with stdlib only: it composes the
// excuse, sanity-checks it against the bounty gate, then writes it to
// /output/entry.txt so the kit can bundle the result.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// The excuse itself — one sentence, no links, well inside 1-199 chars.
const EXCUSE =
  "My street was blocked by a llama wedding, and the bride's mother made me stay for the vows.";

// Gate rules copied from the bounty brief: 1-199 chars, exactly one
// sentence, and no URLs anywhere in the text.
function passesGate(text: string): string[] {
  const problems: string[] = [];
  if (text.length < 1 || text.length > 199) {
    problems.push(`length ${text.length} is outside 1-199`);
  }
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !text.trimEnd().endsWith(".")) {
    problems.push("must be exactly one sentence ending with a period");
  }
  if (/https?:\/\/|www\./i.test(text)) {
    problems.push("must not contain a link");
  }
  // A one-sentence excuse must also be a single line: a newline inside
  // the text would make the bundled entry.txt look like two entries.
  if (/[\r\n]/.test(text)) {
    problems.push("must be a single line without line breaks");
  }
  return problems;
}

function main(): void {
  const excuse = EXCUSE.trim();
  const problems = passesGate(excuse);
  if (problems.length > 0) {
    throw new Error(`gate failed: ${problems.join("; ")}`);
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, excuse + "\n", "utf8");

  // Read back what we just wrote and confirm it round-trips cleanly.
  // Compare the raw bytes (excuse + exactly one trailing newline) so a
  // stray extra newline or missing newline cannot slip through silently.
  const raw = readFileSync(OUTPUT_FILE, "utf8");
  if (raw !== excuse + "\n") {
    throw new Error("round-trip mismatch: written file differs from excuse");
  }
  const written = raw.trimEnd();
  const recheck = passesGate(written);
  if (recheck.length > 0) {
    throw new Error(`gate failed on written file: ${recheck.join("; ")}`);
  }

  console.log(`wrote ${OUTPUT_FILE} (${excuse.length} chars)`);
  console.log(excuse);
}

main();
