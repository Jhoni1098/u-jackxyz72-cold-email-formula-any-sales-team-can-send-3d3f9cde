// Cold email formula any sales team can send.
// One reusable template: fill the bracketed blanks, pick a subject, send.
// The follow-up reuses the same blanks, so a rep never rewrites from scratch.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const entry = `COLD EMAIL FORMULA: fill [blanks], pick 1 subject, send

SUBJECTS
1. [Name], quick idea for [Company]
2. [Name], [pain] at [Company]?
3. How [peer company] got [result]
4. Still [doing pain task] by hand?

EMAIL
Hi [Name],
Saw [Company] [trigger: is hiring / launched X / opened a new office]. That usually makes [pain] harder, not easier.
We help [team type] [main result: save hours / cut costs / win customers] with [product], without [usual hassle]. [Peer company] used it to [specific result] in [timeframe].
Reply "send" and I'll send a 3-line example made for [Company]. No call, no deck.
[Your name], [Your company]

No proof yet? Swap the peer line for: "Happy to run a small free test, so you can judge it yourself."

FOLLOW-UP (day 3, same thread)
Hi [Name], one extra idea: [one useful tip tied to their pain]. Want the 3-line example for [Company], or should I close the loop? Reply "send" or "close." No reply, I'll stop.

Rule: one real trigger fact beats ten compliments.`;

const outPath =
  process.env.OUTPUT_PATH ??
  join(process.env.OUTPUT_DIR ?? "/output", "entry.txt");

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`wrote ${[...entry].length} chars to ${outPath}`);
