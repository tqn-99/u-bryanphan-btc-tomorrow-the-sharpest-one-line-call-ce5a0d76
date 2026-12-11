import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence (158 characters, max 160): BTC's close tomorrow, Saturday
// 12 Dec 2026 (Friday 11 Dec verified by `date`: expiry day). Direction LONG
// to $48,400 from ~$46,900 (CoinGecko $46,861,
// -6.70% 24h, 11 Dec 07:13 WIB; Coinbase spot $46,911.50; Finnhub $46,966.14
// at 00:01 UTC). Catalyst: Friday 11 Dec options expiry (Bitfinex: options
// imply $44,400-$50,500 into the expiry) sweeps the $46,000 stops, then
// Extreme Fear at 5 flips into a short-covering bounce. Context: Fed hiked
// 25bp on 9 Dec to 4.00-4.25% with a hawkish 2027 median of 4.6%; Nov CPI
// 3.7% YoY (headline -0.1% MoM, core +0.2%) failed to lift BTC off its
// $51,570 realized-price rejection; ~$584M liquidated in 24h, mostly longs.
// Invalidation is folded in after the semicolon: dead below $45,800.
const SENTENCE =
  "BTC closes Dec 12 at $48,400 as Friday's options expiry sweeps the $46,000 stops and Extreme Fear at 5 flips into a short-covering bounce; dead below $45,800.";

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

// Gate self-check: the sealed scorer requires UTF-8 text of 1 to 160
// characters, not only whitespace. Refuse to write an invalid entry.
if (SENTENCE.length < 1 || SENTENCE.length > 160 || SENTENCE.trim().length === 0) {
  throw new Error(`Sentence is ${SENTENCE.length} characters; gate requires 1 to 160.`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, SENTENCE, "utf8");
console.log(`Wrote ${SENTENCE.length} characters to ${outFile}`);
