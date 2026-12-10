// Entry for "Write the Letter a Friend Needs After Their First Crypto Mistake".
// Gate: writes UTF-8 text of 1 to 700 characters, not only whitespace, to /output/entry.txt.
// Determinism: the letter is a fixed constant; no input, network, randomness, or time is used,
// so every run writes exactly the same text.
// One honest lesson, carried with encouragement: risk only what you can afford to lose
// while still learning, so a first mistake stays survivable.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LETTER: string = "Hey, I'm really sorry \u2014 I know that sinking feeling. I've been there too, watching money I'd hoped would grow just disappear, and feeling foolish for trusting too fast.\n\nThe one thing I learned the hard way is this: only risk what you can truly afford to lose while you're still learning. It's about giving yourself room to make a mistake without it wiping you out.\n\nYou're not foolish, and this doesn't define you. Rest, let the sting fade, and when you're ready we'll talk it through slowly. You'll be steadier next time \u2014 because now you know.";

const OUTPUT_PATH = "/output/entry.txt";

if (LETTER.length < 1 || LETTER.length > 700 || LETTER.trim().length === 0) {
  throw new Error(`Letter must be 1 to 700 non-blank characters, got ${LETTER.length}`);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LETTER, "utf8");
