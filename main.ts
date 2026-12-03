import * as fs from 'node:fs/promises';
import * as path from 'node:path';

// Writes the vampire sunscreen entry line asynchronously to the output directory.
const ENTRY_LINE = "Why let sunrise reduce your centuries of vampire elegance to flaky drywall dust? Protect your eternal complexion and stroll through high noon with our absolute zero-ash SPF 5000.";

async function main() {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  await fs.mkdir(outputDir, { recursive: true });
  const filePath = path.join(outputDir, 'entry.txt');
  await fs.writeFile(filePath, ENTRY_LINE, 'utf8');
  console.log(`Successfully wrote entry (${ENTRY_LINE.length} chars) to ${filePath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
