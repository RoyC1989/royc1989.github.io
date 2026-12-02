// Builds dist/ from src/ plus the public GitHub repos of USER.
// Usage: npm run build   (set GITHUB_TOKEN to raise the API rate limit; CI does this)
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { USER, languageShares, renderPage, selectRepos } from './site.mjs';

const root = new URL('../', import.meta.url);
const src = new URL('src/', root);
const dist = new URL('dist/', root);

async function gh(path) {
  const headers = { Accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(`https://api.github.com${path}`, { headers });
  if (!res.ok) throw new Error(`GitHub API ${path}: ${res.status} ${res.statusText}`);
  return res.status === 204 ? [] : res.json();
}

const repos = selectRepos(await gh(`/users/${USER}/repos?type=owner&per_page=100`));

for (const repo of repos) {
  const [langs, contributors] = await Promise.all([
    gh(`/repos/${USER}/${repo.name}/languages`),
    gh(`/repos/${USER}/${repo.name}/contributors?per_page=100`),
  ]);
  repo.langs = languageShares(langs);
  repo.contributors = contributors.length;
}

await mkdir(dist, { recursive: true });
const template = await readFile(new URL('template.html', src), 'utf8');
await writeFile(new URL('index.html', dist), renderPage(template, repos));
for (const asset of ['style.css', 'favicon.svg']) {
  await copyFile(new URL(asset, src), new URL(asset, dist));
}
console.log(`Built dist/ with ${repos.length} project(s).`);
