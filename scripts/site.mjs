// Pure helpers for building the homepage: no network, no file system.

export const USER = 'RoyC1989';
export const HIDE_TOPIC = 'hide';
const MAX_LANGS = 4;

// GitHub's language colours for what we're likely to use; anything else is grey.
const LANG_COLORS = {
  TypeScript: '#3178c6', JavaScript: '#f1e05a', Python: '#3572A5', HTML: '#e34c26',
  CSS: '#663399', SCSS: '#c6538c', Dart: '#00B4AB', Shell: '#89e051', C: '#555555',
  'C++': '#f34b7d', 'C#': '#178600', Go: '#00ADD8', Rust: '#dea584', Java: '#b07219',
  Kotlin: '#A97BFF', Swift: '#F05138', Dockerfile: '#384d54', Other: '#6b7280',
};
const colorOf = (name) => LANG_COLORS[name] ?? LANG_COLORS.Other;

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export const month = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });

// Public repos worth showing: no forks, nothing archived or tagged `hide`,
// and not this site's own repo. Most recently pushed first.
export function selectRepos(repos) {
  const siteRepo = `${USER}.github.io`.toLowerCase();
  return repos
    .filter((r) => !r.fork && !r.archived && !r.topics?.includes(HIDE_TOPIC))
    .filter((r) => r.name.toLowerCase() !== siteRepo)
    .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at));
}

// Language byte counts -> top N as percentages, the rest folded into "Other".
export function languageShares(bytesByLang) {
  const total = Object.values(bytesByLang).reduce((a, b) => a + b, 0);
  if (!total) return [];
  const sorted = Object.entries(bytesByLang).sort((a, b) => b[1] - a[1]);
  const top = sorted.slice(0, MAX_LANGS).map(([name, bytes]) => ({ name, pct: (bytes / total) * 100 }));
  const rest = sorted.slice(MAX_LANGS).reduce((a, [, b]) => a + b, 0);
  if (rest) top.push({ name: 'Other', pct: (rest / total) * 100 });
  return top;
}

// One project card. `repo` is a GitHub repo object plus `langs` and `contributors`.
export function card(repo) {
  const bar = repo.langs.map((l) =>
    `<span style="width:${l.pct.toFixed(1)}%;background:${colorOf(l.name)}"></span>`).join('');
  const legend = repo.langs.map((l) =>
    `<span><i style="background:${colorOf(l.name)}"></i>${esc(l.name)} ${l.pct.toFixed(1)}%</span>`).join('');
  const stat = (n, label) => `<span><b>${n}</b>${label}</span>`;

  return `        <article class="card">
          <header>
            <h3><a href="${esc(repo.html_url)}"><small>${USER}/</small>${esc(repo.name)}</a></h3>
            ${repo.homepage ? `<a href="${esc(repo.homepage)}">Live site ↗</a>` : ''}
          </header>
          ${repo.description ? `<p>${esc(repo.description)}</p>` : '<p class="none">No description yet.</p>'}
          ${repo.langs.length ? `<div><div class="langbar">${bar}</div><div class="langs">${legend}</div></div>` : ''}
          <div class="stats">
            ${stat(repo.contributors, 'contributors')}${stat(repo.stargazers_count, 'stars')}${stat(repo.forks_count, 'forks')}${stat(repo.open_issues_count, 'issues')}
            <span><b>${month(repo.pushed_at)}</b>last update</span>
          </div>
        </article>`;
}

export function renderPage(template, repos, now = new Date()) {
  return template
    .replace('<!-- PROJECTS -->', repos.map(card).join('\n'))
    .replace('<!-- UPDATED -->', month(now.toISOString()));
}
