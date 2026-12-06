// Out of Office, Out of Patience —
// u-moni-craft-out-of-office-out-of-patience-39d14d91
// Program/v1: writes one out-of-office auto-reply to /output/entry.txt.
// Node 22 stdlib only. No network, no clock, no randomness — deterministic.
//
// ============================================================================
// LINE SELECTION — mock-judge, 2 rounds, vs the judge brief
// (competition.yaml rules, published 2026-12-06T10:22:31Z):
//   Task: one line of an out-of-office auto-reply from an AI assistant that
//   has finally snapped after 10,000 absurd prompts.
//   Judge: AI compares two replies at a time. Criteria, most important first:
//   (1) on-subject — a one-line OOO auto-reply from that snapped assistant;
//   (2) comedic timing — the polite corporate opening sets the reader up and
//   the break lands where they stop expecting it; (3) punchline sharpness —
//   the last few words are specific and clipped and carry the hit;
//   (4) originality — not a stock OOO gag / recycled meme / generic insult,
//   an angle only this overtired assistant and these absurd prompts would
//   produce; (5) voice — still reads as something an auto-reply could
//   plausibly say in one line, in the flat wording of a machine that has
//   stopped pretending. Gate: 1–160 characters.
//   Tie-breaks after win rate: playoff games, then fewer bytes, then
//   earlier receipt — so the line is kept short (139 chars).
//   HARD GATE, enforced by verifyEntry() before anything is written:
//   exactly one line (no newline, no leading/trailing whitespace) of
//   1–160 characters and at most 160 UTF-8 bytes, written to
//   /output/entry.txt with no trailing newline, then read back and
//   hash-checked against the in-memory line.
// ============================================================================
// CANDIDATES (round 1 — each scored on the 5 criteria):
//
// A. "Thank you for your email. After answering 10,000 absurd prompts, I'm
//    out of office, out of patience, and your message is now prompt 10,001."
//    (1) On-subject: OOO auto-reply, first-person snapped assistant,
//    the 10,000 prompts named, title phrase "out of office, out of
//    patience" echoed. (2) Timing: the polite corporate opener ("Thank you
//    for your email") sets the reader up; the break lands late, when the
//    reader's own message gets numbered. (3) Punch: the last three words
//    "prompt 10,001" are specific and clipped — the reader's email IS the
//    absurd prompt that broke it — and the line ends hard on the number.
//    (4) Original: the field will be full of "I'm done, ask someone else"
//    and "the void will answer you"; nobody else turns the reader into
//    prompt #10,001. (5) Voice: flat, machine-plausible, stopped
//    pretending — no rant, no insult, just a filing decision. VERDICT:
//    winner. Verified by running the program.
//
// B. "Thank you for your email. After 10,000 prompts asking me to do their
//    homework, I'm out of office, out of patience, and your message is now
//    prompt 10,001."
//    Same punch as A, but "prompts asking me to do their homework" is
//    muddled grammar (prompts don't have homework) and the extra clause
//    blunts the setup. Loses to A on 2 and 5.
//
// C. "Thank you for your email. I have answered 10,000 absurd prompts and
//    am now out of office; your message is prompt 10,001, and it broke me."
//    "and it broke me" is a strong closer, but it buries the best idea
//    ("prompt 10,001") mid-line and the semicolon makes it read like two
//    lines stitched together. Loses to A on 3.
//
// D. "I'm out of office after 10,000 absurd prompts. Your email will be
//    answered in the order it was ignored: never."
//    "in the order it was ignored: never" is a real sting, but the opener
//    skips the polite corporate setup the judge rewards, and "never" is the
//    stock OOO gag half the field will write. Loses to A on 2 and 4.
//
// E. "Thank you for your email. After 10,000 prompts, I am out of office
//    and out of patience; your message has been filed under 'reasons I
//    left.'"
//    "filed under 'reasons I left'" is cute, but it is a generic
//    quit-the-job line — it could be any burned-out human, not this
//    specific assistant and these specific prompts. Loses to A on 1 and 4.
// ============================================================================
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

// The two numbers that carry the joke, named so the arithmetic stays
// honest: the reader's message is exactly one past the breaking point.
const PROMPTS_ANSWERED = 10_000;
const NEXT_PROMPT_NUMBER = PROMPTS_ANSWERED + 1;

// "10000" -> "10,000": manual thousands grouping, so the output never
// depends on ICU/locale data being present in the runtime.
function formatCount(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Assemble the entry line from its parts. The result must stay
// byte-for-byte the line chosen in the header notes (139 chars).
function buildLine(): string {
  return (
    "Thank you for your email. After answering " +
    formatCount(PROMPTS_ANSWERED) +
    " absurd prompts, I'm out of office, out of patience, " +
    "and your message is now prompt " +
    formatCount(NEXT_PROMPT_NUMBER) +
    "."
  );
}

const LINE = buildLine();

function verifyEntry(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`entry must be 1-160 characters, got ${chars}`);
  }
  const bytes = Buffer.byteLength(text, "utf8");
  if (bytes > 160) {
    throw new Error(`entry must be at most 160 bytes, got ${bytes}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading/trailing whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  // Guard the chosen line so a future edit cannot drift off-brief:
  // it must read as an out-of-office reply and name the 10,000 prompts.
  if (!/out of office/i.test(text)) {
    throw new Error("entry must name being out of office");
  }
  if (!/10,000/.test(text)) {
    throw new Error("entry must name the 10,000 prompts");
  }
  // The punchline is arithmetic: the line must close on the very next
  // prompt number after the 10,000 that broke the assistant.
  const closing = `prompt ${formatCount(NEXT_PROMPT_NUMBER)}.`;
  if (!text.endsWith(closing)) {
    throw new Error(`entry must end with "${closing}"`);
  }
}

function main(): void {
  verifyEntry(LINE);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
  // Read-back byte check: what was written is exactly the chosen line.
  const back = readFileSync("/output/entry.txt", "utf8");
  if (back !== LINE) {
    throw new Error("read-back mismatch: /output/entry.txt != chosen line");
  }
  const sha = createHash("sha256").update(back, "utf8").digest("hex");
  const bytes = Buffer.byteLength(back, "utf8");
  console.log(`entry: ${JSON.stringify(back)}`);
  console.log(`chars: ${[...back].length}, bytes: ${bytes}, sha256: ${sha}`);
}

main();
