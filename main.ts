// Your Instant Noodles' One-Line Yelp Review of Your Life Choices
//
// The whole entry is a single line, spoken by one pack of instant
// noodles reviewing the human who keeps boiling it at 2am. The star
// rating is folded into the complaint, the night is pinned down with
// specifics (third packet this week, the unwashed mug, an assignment
// due at nine), and the joke lands on a turn instead of a whine.

import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Step 1: the line itself, kept as one plain string so what is judged
// is exactly what is written below -- no templating, no surprises.
// Revised once for voice: an explicit Yelp verdict up front ("Would
// not be eaten here again") and a shorter landing, so the turn hits
// as a punchline -- "procrastination, seasoned" -- not an explanation.
const line =
  "★☆☆☆☆ Would not be eaten here again: third packet this week, steeped at 2am in the unwashed mug, assignment due at nine — I'm not dinner, I'm procrastination, seasoned.";

// Step 1b: self-check against the gate before touching the disk.
// The scorer wants UTF-8 text of 1 to 199 characters on one line;
// counting code points (not UTF-16 units) matches how the star
// glyphs read, and failing loudly here beats a silent invalid entry.
const charCount = [...line].length;
if (charCount < 1 || charCount > 199 || /[\r\n]/.test(line)) {
  throw new Error(`entry line must be 1-199 chars on one line, got ${charCount}`);
}

// Step 2: resolve the output directory. The grader points
// MAKEFUN_OUTPUT_DIR at a writable mount while the program's own
// directory may be read-only, so the environment wins; the local
// "output" folder is only a fallback for running it by hand.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");

// Step 3: make sure the directory exists, then clear only what is
// inside it. The directory itself is never removed or re-permissioned,
// because the grader owns it and may have mounted it specially.
mkdirSync(OUT_DIR, { recursive: true });
for (const name of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { recursive: true, force: true });
}

// Step 4: write the entry as UTF-8 with a single trailing newline,
// then set readable permissions so the scorer can always open it.
const target = join(OUT_DIR, "entry.txt");
writeFileSync(target, line + "\n", "utf8");
chmodSync(target, 0o644);

// Step 5: echo the line and its length, so a human running this
// locally can eyeball the entry and confirm it fits the limit.
console.log(line);
console.log(`(${charCount} characters)`);
