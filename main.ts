// Best AI Shorts Formula — Lock Hook, Caption & Retention
// Writes the 30s faceless Short formula to /output/entry.txt (277 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `HOOK 0-2s alarm 06:00, "AI farmed while I slept?" CAPS: word-by-word, bold white low, $/time yellow. 2-8 bal jumps; 8-23 log 02:00/03:30/05:00; 23-26 glitch; 26-30 bal now+Q:"what it buys?" 15s re-hook "it broke." TOOLS CapCut,1.2x VO,9:16. SERIES same open/style; next answers Q`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
