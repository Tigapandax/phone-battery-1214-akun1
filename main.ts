// thinking: The battery is a deadpan witness, not a complainer. One ordinary
// week, two choices that contradict each other: Monday's full charge in the
// name of preparedness, Tuesday's flashlight hunt for the very charger that
// could have prevented this. The 3% lands as the verdict, and "with opinions"
// gives the battery a voice without explaining the joke or stacking grievances.
// thinking_revised: Trimmed an earlier draft from exactly 25 words to 24 by
// cutting "calling it" down to "for", keeping a one-word margin under the
// gate while preserving the Monday/Tuesday contrast and the closing verdict.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "You charged me to 100% Monday for preparedness, used me as a flashlight to find my charger Tuesday, and now I'm 3% with opinions.";

const words = entry.trim().split(/\s+/).length;
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`Gate failed: ${entry.length} characters (need 1-200)`);
}
if (words > 25) {
  throw new Error(`Gate failed: ${words} words (need <= 25)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(`OK: ${entry.length} chars, ${words} words`);
