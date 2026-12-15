// One Spreadsheet Formula That Saves an Hour
// Writes one reusable Sheets/Excel formula (find expected IDs that were
// never received) with an example table, a when-to-use line and an error
// checklist to entry.txt in the output directory
// ($MAKEFUN_OUTPUT_DIR, else /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Find what's missing: expected IDs never received
Paste in D2 (Google Sheets or Excel 365):
=IFERROR(FILTER(A2:A1000,(A2:A1000<>"")*ISNA(MATCH(A2:A1000,B2:B1000,0))),"All matched")

Example:
A Expected | B Received
INV-101    | INV-102
INV-102    | INV-101
INV-103    | INV-105
INV-104    |
INV-105    |
Result (spills from D2): INV-103, then INV-104 below it.

When to use: reconciling invoices, orders, attendance or stock — checking 1,000 IDs takes seconds, not an hour of Ctrl+F.

Error checklist:
- Ranges too short silently miss rows: extend A and B past your last row.
- Trailing spaces break matches ("INV-103 " is not "INV-103"): clean both lists with TRIM first. Letter case does not matter.
- Text vs numbers ("001" vs 1) never match: format both columns the same way.
- Duplicates in column A repeat in the result: dedupe A first if you don't want that.
- "All matched" means nothing is missing; it is not an error.`;

// The gate: entry.txt must be UTF-8 text of 1 to 1000 characters,
// not only white space. Fail loudly rather than write an invalid entry.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 1000 || entry.trim().length === 0) {
  throw new Error(`entry breaks the gate: ${charCount} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
