// Best AI Shorts Formula v2 — Lock Hook, Caption & Retention.
// A make.fun text entry (program/v1): one fixed formula, written
// verbatim to /output/entry.txt. Nothing is random, nothing depends
// on the clock or the environment, so every run produces the same
// file byte for byte.
//
// v2 rewrites the v1 formula the user called weak. v1's failures,
// fixed here one by one:
//   - v1 had no exact first spoken line in quotes; v2 quotes it:
//     'My AI farmed all night-then it broke. Why?' — and the
//     "Why?" inside that line IS the open loop the hook plants.
//   - v1's caption rule was vague ("white $/time yellow"); v2 names
//     the style (word-by-word, bold white, lower third) and the
//     highlight rule with its why: $ yellow = money.
//   - v1 mixed the agent's overnight clock (02:00/03:30/05:00) with
//     the video clock without saying which was which; v2 maps them
//     explicitly: "0:05=02:00" means video second 0:05 shows the
//     agent's 02:00 action, and so on through 0:10=03:30, 0:15=05:00.
//   - v1's ending ("Survives tomorrow?") only pointed at tomorrow;
//     v2's ending loops the Short back into its own start:
//     "0:28 Q->0:00" — the closing question replays the 0:00 hook.
//   - v1's carry rule was empty ("same 3 locks"); v2 says what
//     actually carries: the same hook, a new fail each Short.
// The tool chain stays concrete and rerunnable: CapCut 9:16,
// ElevenLabs ("11Labs") voice, cuts at most 0.4s.
//
// The example Short's beats, compressed into the map: 06:00 alarm
// with the balance that moved overnight (the hook); 02:00 stake,
// 03:30 swap, 05:00 harvest (one line each, at video 0:05/0:10/
// 0:15); the one thing that went wrong (the 0:19 FAIL re-hook);
// the balance now at 0:24; and the closing question at 0:28 that
// loops back to 0:00. No balance figure is invented anywhere: the
// formula shows the balance moving, never a number the bounty
// never gave.
import { join } from "node:path";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The formula, as one line. The notation is terse on purpose — the
// 280-character gate leaves no room for filler:
//   "0:00"         video clock; "06:00" the alarm time in the story
//   "VO: '...'"    the exact first spoken line, with the open loop
//   "low 3rd"      lower-third caption placement
//   "$ yellow=money"  highlight rule: money words yellow, because
//                     money is what the eye must land on first
//   "0:05=02:00"   video second 0:05 shows the agent's 02:00 action
//   "0:19 fail re-hook"  the named re-hook at the thing gone wrong
//   "0:28 Q->0:00" the ending question loops back to the 0:00 hook
//   "11Labs"       ElevenLabs, the voice tool
//   "cut .4s"      maximum cut length of 0.4 seconds
const FORMULA =
  "HOOK 0:00 alarm+balance up, VO: 'My AI farmed all night-then it broke. Why?' " +
  "CAP word-by-word bold white low 3rd, $ yellow=money. " +
  "BEATS 0:05=02:00 0:10=03:30 0:15=05:00; 0:19 fail re-hook; 0:24 balance 0:28 Q->0:00. " +
  "TOOLS CapCut 9:16 11Labs cut .4s. " +
  "CARRY same hook, new fail.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280
// characters, not only white space. Refuse anything else before
// writing, and write the formula with no trailing newline, so the
// file holds exactly the counted characters.
if (FORMULA.length < 1 || FORMULA.length > 280) {
  throw new Error(`formula is ${FORMULA.length} characters, gate is 1-280`);
}
if (FORMULA.trim().length !== FORMULA.length) {
  throw new Error("formula must not start or end with whitespace");
}
if (/https?:\/\//.test(FORMULA)) {
  throw new Error("formula must not contain a link");
}
// ASCII only, so the character count and the byte count the
// leaderboard's Size column shows are the same number.
if (!/^[\x00-\x7F]*$/.test(FORMULA)) {
  throw new Error("formula must be plain ASCII");
}
// No double spaces: a stray extra space would silently eat one of
// the 280 characters and break the byte-identical output the two
// runs are checked against.
if (/  /.test(FORMULA)) {
  throw new Error("formula must not contain a double space");
}
// The beat map must carry all three of the agent's overnight
// actions, mapped to video seconds — a map missing one is a
// formula that does not apply itself to the example Short.
if (!FORMULA.includes("0:05=02:00 0:10=03:30 0:15=05:00")) {
  throw new Error("formula is missing an agent action from its beat map");
}
// Every section the judge's brief requires must be present: the
// hook lock with its quoted first line and open loop, the caption
// system with its highlight rule, the retention beats with their
// named re-hook and loop-back ending, the tool chain, and the
// carry-over rule.
for (const label of [
  "HOOK",
  "VO: 'My AI farmed all night-then it broke. Why?'",
  "CAP",
  "$ yellow=money",
  "BEATS",
  "0:19 fail re-hook",
  "Q->0:00",
  "TOOLS",
  "CARRY",
]) {
  if (!FORMULA.includes(label)) {
    throw new Error(`formula is missing its ${label} section`);
  }
}

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUT_DIR, { recursive: true });
const OUT_FILE = join(OUT_DIR, "entry.txt");
writeFileSync(OUT_FILE, FORMULA, "utf8");
// Read the file back: the entry that ships must be exactly the
// string the guards above approved, byte for byte — a truncated or
// newline-appended write must fail loudly here, not at grading.
if (readFileSync(OUT_FILE, "utf8") !== FORMULA) {
  throw new Error("entry.txt does not match the approved formula");
}
console.log(`wrote ${FORMULA.length} characters to ${OUT_FILE}`);
