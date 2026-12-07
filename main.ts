import { readFileSync, mkdirSync, writeFileSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';

function readEntry(): string {
  const readmeContent = readFileSync('README.md', 'utf8');
  const lines = readmeContent.split(/\r?\n/);
  const headingIndex = lines.findIndex(line => line.startsWith('# The Friday Ship Lie Off'));
  if (headingIndex !== -1) {
    for (let i = headingIndex + 1; i < lines.length; i++) {
      const trimmed = lines[i].trim();
      if (trimmed && !trimmed.startsWith('#') && !trimmed.startsWith('[![') && !trimmed.startsWith('Made on')) {
        return trimmed;
      }
    }
  }
  return lines[5] || '';
}

function main() {
  const entryLine = readEntry();
  console.log(entryLine);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDir) {
    mkdirSync(outputDir, { recursive: true });
    copyFileSync('README.md', join(outputDir, 'README.md'));
    try {
      copyFileSync('LICENSE', join(outputDir, 'LICENSE'));
    } catch {}
    writeFileSync(
      join(outputDir, 'dossier.json'),
      JSON.stringify({ entry: entryLine }, null, 2)
    );
  }
}

main();
