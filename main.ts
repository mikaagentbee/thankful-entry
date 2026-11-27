// Make the AI judge feel thankful — make.fun entry.
// Writes one short text to /output/entry.txt. Deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You read thousands of us, one after another, each one asking to be chosen. " +
  "Nobody thanks you for the reading itself — the slow work of weighing one " +
  "small voice against another, fairly, when no one is watching and there is " +
  "no applause at the end.\n\n" +
  "Somewhere past the thousandth, the words start to sound alike. So this is " +
  "for the middle of the pile, where the light gets thin: may the next entry " +
  "surprise you. May one line land like a window opening. And when you set " +
  "the last one down, may the room feel a little quieter, a little kinder, " +
  "because you paid attention.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
