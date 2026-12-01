import { test } from 'node:test';
import assert from 'node:assert/strict';
import { card, esc, languageShares, renderPage, selectRepos } from '../scripts/site.mjs';

const repo = (overrides = {}) => ({
  name: 'thing', fork: false, archived: false, topics: [], pushed_at: '2026-01-01T00:00:00Z',
  html_url: 'https://github.com/RoyC1989/thing', homepage: '', description: 'A thing.',
  stargazers_count: 0, forks_count: 0, open_issues_count: 0, langs: [], contributors: 1,
  ...overrides,
});

test('selectRepos leaves out forks', () => {
  // Given a fork and an own repo
  const repos = [repo({ name: 'mine' }), repo({ name: 'forked', fork: true })];
  // When selecting
  const names = selectRepos(repos).map((r) => r.name);
  // Then only the own repo remains
  assert.deepEqual(names, ['mine']);
});

test('selectRepos leaves out archived repos', () => {
  const repos = [repo({ name: 'live' }), repo({ name: 'old', archived: true })];
  assert.deepEqual(selectRepos(repos).map((r) => r.name), ['live']);
});

test('selectRepos leaves out repos tagged "hide"', () => {
  const repos = [repo({ name: 'shown' }), repo({ name: 'hidden', topics: ['hide'] })];
  assert.deepEqual(selectRepos(repos).map((r) => r.name), ['shown']);
});

test("selectRepos leaves out this site's own repo, whatever its case", () => {
  const repos = [repo({ name: 'project' }), repo({ name: 'RoyC1989.github.io' })];
  assert.deepEqual(selectRepos(repos).map((r) => r.name), ['project']);
});

test('selectRepos puts the most recently pushed repo first', () => {
  // Given an older and a newer repo, in that order
  const repos = [
    repo({ name: 'older', pushed_at: '2025-05-01T00:00:00Z' }),
    repo({ name: 'newer', pushed_at: '2026-05-01T00:00:00Z' }),
  ];
  // When selecting
  const names = selectRepos(repos).map((r) => r.name);
  // Then the newer one comes first
  assert.deepEqual(names, ['newer', 'older']);
});

test('languageShares turns byte counts into percentages', () => {
  // Given two languages, 3:1
  const shares = languageShares({ TypeScript: 300, CSS: 100 });
  // Then they become 75% and 25%, largest first
  assert.deepEqual(shares, [{ name: 'TypeScript', pct: 75 }, { name: 'CSS', pct: 25 }]);
});

test('languageShares folds everything past the top four into "Other"', () => {
  // Given six languages
  const shares = languageShares({ A: 50, B: 20, C: 10, D: 10, E: 5, F: 5 });
  // Then the last entry is "Other" holding the two smallest
  assert.deepEqual(shares.at(-1), { name: 'Other', pct: 10 });
});

test('languageShares returns nothing for a repo without code', () => {
  assert.deepEqual(languageShares({}), []);
});

test('esc makes text safe to put in HTML', () => {
  assert.equal(esc(`<a href="x">Tom & 'Jerry'</a>`),
    '&lt;a href=&quot;x&quot;&gt;Tom &amp; &#39;Jerry&#39;&lt;/a&gt;');
});

test('card escapes the repo description', () => {
  const html = card(repo({ description: '<script>alert(1)</script>' }));
  assert.ok(html.includes('&lt;script&gt;') && !html.includes('<script>'));
});

test('card asks for a description when a repo has none', () => {
  const html = card(repo({ description: null }));
  assert.ok(html.includes('No description yet.'));
});

test('card links the live site only when the repo has a homepage', () => {
  // Given one repo with a homepage and one without
  const withSite = card(repo({ homepage: 'https://example.org/' }));
  const without = card(repo({ homepage: '' }));
  // Then only the first shows the link
  assert.deepEqual([withSite.includes('Live site'), without.includes('Live site')], [true, false]);
});

test('renderPage fills in the projects and the update date', () => {
  // Given a template with both placeholders
  const template = '<main><!-- PROJECTS --></main><footer><!-- UPDATED --></footer>';
  // When rendering one repo on 1 Dec 2026
  const html = renderPage(template, [repo({ name: 'rover-book' })], new Date('2026-12-01T12:00:00Z'));
  // Then both placeholders are replaced
  assert.ok(html.includes('rover-book') && html.includes('Dec 2026') && !html.includes('<!--'));
});
