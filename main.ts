// Two Hours Late, One Perfect Excuse — one text to the boss after
// waking up two hours late.
//
// The joke: panic first ("sprinting in now"), then the universally
// recognised dreamt-the-whole-morning routine — dream-me showered,
// commuted, and even nailed standup — collapsing into real me, two
// hours late, betrayed and still in pajamas. Workplace-specific,
// relatable, and it reads like a genuinely flustered text rather
// than a stock alarm-didn't-go-off line.
//
// Deterministic: the same text is written on every run. Nothing is
// read from the network, the environment, or any file in this repo.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "Sorry boss, sprinting in now: dream-me showered, commuted, and nailed standup. Real me woke two hours late, betrayed and still in pajamas.";

// Gate self-checks: the brief caps the text at 25 words, and the
// sealed scorer requires UTF-8 text of 1 to 180 characters, not only
// whitespace. Count words and characters before writing anything.
const words = TEXT.trim().split(/\s+/).filter(Boolean);
if (words.length > 25) {
  throw new Error(`text is ${words.length} words, over the 25-word cap`);
}
if (TEXT.length < 1 || TEXT.length > 180 || TEXT.trim().length === 0) {
  throw new Error(`text is ${TEXT.length} characters, outside the 1-180 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
