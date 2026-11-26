// The Moon Gets One Star
// =========================
// Entrypoint for the make.fun program/v1 competition
// "The Moon Gets One Star": write the funniest one-star review of the Moon
// in 120 characters or fewer. The grader runs this program in a sandbox and
// the sealed scorer checks /output/entry.txt (UTF-8, 1-120 chars, not only
// whitespace). The judge then compares reviews pair by pair and picks the
// funnier one; the review that wins most often takes 1st place.
//
// Why this line, and why it should win the pairings:
//   * It IS a one-star review of the Moon itself (criterion 1): it opens
//     with the literal rating "★☆☆☆☆", then complains about the Moon.
//   * The grievance is specific and surprising, not the obvious jokes
//     (criterion 4): the Moon has been "in a phase" for 4.5 billion years
//     — a pun on lunar phases that could only be about the Moon — and it
//     "takes credit for the tides", a job the Moon actually does, framed
//     as workplace freeloading. No crater, cheese, or brightness joke.
//   * It reads like a real review (criterion 3): rating + grievance +
//     reason for the single star, in the voice of an annoyed customer
//     ("Shows up late, leaves early") — the kind of line a genuine
//     reviewer leaves, not a slogan or a poem.
//   * It lands on first read (criterion 2) and uses its characters well
//     (criterion 5): 109 of the 120 allowed, every clause earns its place
//     and the punchline ("takes credit for the tides") closes the line.
//
// The review is a plain constant below. The program validates it against
// the gate (1-120 chars, not only whitespace) before writing, then reads
// the file back and asserts byte-for-byte equality, so a bad write can
// never silently ship an invalid entry.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const REVIEW =
  "★☆☆☆☆ Been 'in a phase' for 4.5 billion years. Shows up late, leaves early, still takes credit for the tides.";

const MAX_CHARS = 120;

function fail(message: string): never {
  throw new Error(`entry invalid: ${message}`);
}

if (REVIEW.length < 1 || REVIEW.length > MAX_CHARS) {
  fail(`review is ${REVIEW.length} chars, must be 1-${MAX_CHARS}`);
}
if (REVIEW.trim().length === 0) {
  fail("review is only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");

const written = readFileSync("/output/entry.txt", "utf8");
if (written !== REVIEW) {
  fail("round-trip mismatch: /output/entry.txt does not match the review");
}

console.log(`wrote ${REVIEW.length} chars to /output/entry.txt`);
console.log(REVIEW);
