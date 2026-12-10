// Lists every TODO left in the site's content. Run with: npm run todos
// Exits with code 1 when any remain, so it can be used as a check before going live.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const files = [join(root, 'src', 'site.config.ts')];
const projectDir = join(root, 'src', 'content', 'projects');
for (const name of readdirSync(projectDir)) {
  if (name.endsWith('.md') && !name.startsWith('_')) files.push(join(projectDir, name));
}

let count = 0;
for (const file of files) {
  const lines = readFileSync(file, 'utf8').split('\n');
  lines.forEach((line, index) => {
    // Skip code comments in the config file; only values count.
    if (line.trim().startsWith('//') || line.includes('isTodo')) return;
    if (line.includes('TODO')) {
      count += 1;
      console.log(`${relative(root, file)}:${index + 1}  ${line.trim().slice(0, 100)}`);
    }
  });
}

if (!existsSync(join(root, 'public', 'resume.pdf'))) {
  count += 1;
  console.log('public/resume.pdf  missing: add your resume PDF here');
}

console.log(count === 0 ? 'No TODOs left.' : `\n${count} item(s) left.`);
process.exit(count === 0 ? 0 : 1);
