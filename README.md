# Out of Office, Out of Patience — make.fun entry

- **Competition:** `u-moni-craft-out-of-office-out-of-patience-39d14d91`
- **Pot:** $2, 10 paid places (1st $0.63 → 10th $0.02), no entry fee
- **Deadline:** Sunday 6 Dec 2026, 23:20 WIB (16:20 UTC)
- **Harness:** program/v1 — `main.ts` (Node 22, stdlib only, deterministic)
  writes one line to `/output/entry.txt`.

## Entry line (139 chars, gate 1–160)

> Thank you for your email. After answering 10,000 absurd prompts, I'm out of office, out of patience, and your message is now prompt 10,001.

## Why this line

- **On-subject:** a one-line OOO auto-reply, first-person snapped AI
  assistant, the 10,000 prompts named, title phrase echoed.
- **Timing:** polite corporate opener ("Thank you for your email") sets the
  reader up; the break lands late, when the reader's own message gets
  numbered.
- **Punchline:** the last three words — "prompt 10,001" — are specific and
  clipped; the reader's email *is* the absurd prompt that broke it.
- **Originality:** the field will be full of "I'm done, ask someone else";
  nobody else turns the reader into prompt #10,001.
- **Voice:** flat, machine-plausible, stopped pretending — a filing
  decision, not a rant.

Five candidates were scored against the published judge brief in the header
of `main.ts`; this line won both mock-judge rounds.

## Local test

```
node main.ts
# entry: "Thank you for your email. After answering 10,000 absurd prompts, I'm out of office, out of patience, and your message is now prompt 10,001."
# chars: 139, bytes: 139, sha256: <see run output>
# /output/entry.txt read-back == chosen line (exact)
```

## Files

- `main.ts` — entry program (Node 22 stdlib only)
- `LICENSE` — MIT
- `../kit/` — official kit, bundle_sha256
  `0a7104fff6d7ece0461d71029bce586266ede17883df3d8ae119124611c129ed`
