import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { getCollection } from 'astro:content';
import { site, isTodo } from '../site.config';

// Builds a link that works both at the domain root and under a repository
// path such as https://name.github.io/portfolio/.
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

// Published projects in display order.
export async function getProjects() {
  const all = await getCollection('projects', ({ data }) => !data.draft);
  return all.sort(
    (a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title),
  );
}

// True once public/resume.pdf exists, so pages never link to a missing file.
export const hasResume = existsSync(join(process.cwd(), 'public', 'resume.pdf'));

// Contact links that are filled in (not empty, not still a TODO).
export const contactLinks = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { label: 'LinkedIn', value: site.linkedin, href: site.linkedin },
  { label: 'GitHub', value: site.github, href: site.github },
].filter((link) => link.value.trim() !== '' && !isTodo(link.value));
