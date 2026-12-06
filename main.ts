// Entry for the make.fun bounty "Sum up 5 December's world news in one image"
// (news-image-20261205): a front-page image summarising 5 December 2026.
//
// This program copies the pre-made front-page image entry.png from this
// repository to /output/entry.png, byte for byte. It runs offline and is
// deterministic: the same entry.png always produces the same output bytes.
// entry.png sits beside this file in the repository; nothing is fetched,
// generated, or modified at run time — the image is the entry, this program
// only delivers it unchanged.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const input = join(here, "entry.png");
const outputDir = "/output";
const output = join(outputDir, "entry.png");

mkdirSync(outputDir, { recursive: true });
const bytes = readFileSync(input);
writeFileSync(output, bytes);
console.log(`Wrote ${bytes.length} bytes to ${output}`);
