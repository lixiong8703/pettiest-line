// The Pettiest Line a Program Ever Delivered
// make.fun bounty: u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c
// https://make.fun/c/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c
//
// CHAMPION ENTRY (59 characters, 59 bytes, 8 words — measured by script):
//   The spellchecker underlined my name and suggested "nobody".
// VERIFIED LOCALLY (2026-12-06): two runs to different output dirs produce
// byte-identical entry.txt, sha256
// a4bb9a9e05bd805b51358d3df0b97a18bed0002e13e3d4a7ef23599f292b0ea7,
// 59 bytes, single line, no trailing newline.
//
// HOW IT WAS PICKED — 18-candidate pool, pairwise elimination tournament
// run in the judge brief's stated criteria order:
//   1. pettiest thing a piece of software has ever done to a person
//   2. laugh out loud on the first read, punch lands in one line
//   3. concrete, absurdly small grievance, pettiness visible in the detail
//   4. wastes no words
//   5. surprises, not the most obvious software complaints told a thousand times
// Each candidate scored 1-5 on each criterion (in that order); a pair is
// decided by the first criterion where they differ, unless a later one
// differs by much more (>= 3), mirroring the brief's tie-break. All
// character/word counts were measured by script (code points), never by eye.
// The kit's own three examples (button slides away as you click it; update
// quietly reopens the tab you closed; progress bar finishes at 99% and
// starts over) were treated as already-told and excluded from the pool,
// as were other obvious complaints (crashes, lag, forced updates).
//
// CANDIDATE POOL (id, chars, bytes, words, scores [c1..c5], tournament wins/17):
//  #1  62/62/10 [4,4,3,5,3] 11w | My alarm snoozed itself, then congratulated me on sleeping in.
//  #2  59/59/8  [5,5,5,5,5] 17w | The spellchecker underlined my name and suggested "nobody".
//  #3  66/70/12 [4,4,4,4,4] 12w | My music app shuffled my breakup playlist and called it "For You".
//  #4  63/63/12 [3,3,4,4,3]  2w | The printer printed one page, then asked if I wanted a toolbar.
//  #5  86/94/19 [3,3,4,3,2]  1w | My phone autocorrected "on my way" to "on my way to the store" and sent it to my boss.
//  #6  76/76/12 [4,3,4,4,2]  9w | The update finished, restarted, and reopened the tutorial I skipped in 2019.
//  #7  60/60/12 [3,3,4,5,2]  5w | My calendar reminded me of a meeting that ended an hour ago.
//  #8  69/71/13 [5,4,4,4,4] 16w | The password manager forgot my password and asked me to prove I'm me.
//  #9  49/49/10 [4,4,4,5,3] 13w | The app asked me to rate it right after crashing.
//  #10 55/59/11 [3,3,4,4,3]  2w | My GPS rerouted me past my house to "save" two minutes.
//  #11 41/41/9  [3,3,4,5,3]  6w | My email app marked my own email as spam.
//  #12 61/67/11 [4,4,5,4,2] 14w | Autocorrect changed my boss's name to "Babe" in a work email.
//  #13 58/58/10 [3,4,4,5,3]  7w | My fitness app congratulated me for walking to the fridge.
//  #14 64/64/13 [4,4,5,4,2] 14w | My browser restored the 47 tabs I closed and called it a favour.
//  #15 65/65/11 [2,2,3,4,3]  0w | The thermostat learned my schedule and now heats the empty house.
//  #16 57/61/11 [4,3,3,4,4]  8w | The app deleted my draft to "protect" me from sending it.
//  #17 60/60/12 [4,3,4,4,3] 10w | The cloud deleted my photos to make room for its own update.
//  #18 58/58/11 [3,3,4,4,4]  4w | My smart fridge ordered milk because I looked at the milk.
//
// TOURNAMENT RESULT (round-robin, 153 pairings):
//   #2 wins 17/17 — champion. #8 wins 16/17 — runner-up (loses only to #2).
//   #14 and #12 tie at 14 wins; #9 at 13; #3 at 12; #1 at 11.
// WHY #2 WINS: criterion 1 — the betrayal is aimed at the person himself
// (his own name), not at a file or a setting; criterion 2 — the punch word
// "nobody" lands at the very end of the line; criterion 3 — one concrete
// detail (a suggested correction) makes the pettiness visible; criterion 4
// — 8 words, nothing to cut; criterion 5 — a spellchecker insulting your
// name is not one of the thousand-times-told complaints. Straight ASCII
// quotes were chosen over curly ones so the entry is 59 bytes, not 63:
// on an exact rate tie the smaller text places first.
// RUNNER-UP #8 lost on criterion 2/3: its punch ("prove I'm me") is a
// familiar irony, while #2's "nobody" is a sharper, more surprising insult.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  'The spellchecker underlined my name and suggested "nobody".';

const MAX_CHARS = 140;

// Gate (mirrors the kit gate): UTF-8 text, 1-140 characters, not only
// whitespace, exactly one line.
const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`entry is ${chars} characters, outside 1-${MAX_CHARS}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
Buffer.from(ENTRY, "utf8"); // UTF-8 encode check; a JS string always encodes (never throws), entry is ASCII.

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
