// Verifies chess content that ships on the site (Node >= 23 strips TS types).
// usage: npm run verify:chess
import { Chess } from "chess.js";
import { famousGames } from "../src/data/famous-games.ts";
import { puzzleOfTheWeek } from "../src/data/puzzles.ts";

let failed = 0;
const fail = (msg) => { failed++; console.error(`✗ ${msg}`); };

for (const g of famousGames) {
  const chess = new Chess();
  let ok = true;
  for (const [i, san] of g.moves.entries()) {
    try { chess.move(san); } catch { fail(`${g.id}: illegal move ${Math.floor(i / 2) + 1}${i % 2 ? "…" : "."} ${san}`); ok = false; break; }
  }
  if (!ok) continue;
  if (!chess.isCheckmate()) fail(`${g.id}: game does not end in checkmate`);
  else if (g.startPly < 0 || g.startPly >= g.moves.length) fail(`${g.id}: startPly out of range`);
  else console.log(`✓ ${g.nickname} (${g.white}–${g.black}, ${g.year}): ${g.moves.length} plies, ends ${g.moves.at(-1)}`);
}

{
  const p = puzzleOfTheWeek;
  const chess = new Chess(p.fen);
  try {
    for (const san of p.solution) chess.move(san);
    if (!chess.isCheckmate()) fail(`puzzle ${p.id}: solution does not end in checkmate`);
    else console.log(`✓ Puzzle ${p.id}: ${p.solution.join(" ")}`);
  } catch (e) { fail(`puzzle ${p.id}: ${e.message}`); }
}

if (failed) { console.error(`\n${failed} problem(s) found.`); process.exit(1); }
