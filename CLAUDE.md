# royc1989.github.io: working notes for Claude

Roy's personal homepage (GitHub Pages user site). See README.md for how it is built.

## Intent
- A personal space, not a CV: a landing page for friends, fellow tinkerers and people looking
  for Roy's projects. No LinkedIn or career pitch unless Roy asks for it.
- Tone: casual, warm, in Roy's own voice. Don't phrase anything so it looks down on any job or path.
- English only, British spelling (favourite, neighbourhood, centre, cosy).
- Upkeep must stay near zero: projects come from the GitHub API, not a hand-kept list.

## Engineering
- KISS: plain HTML/CSS, one small build script, no dependencies or frameworks.
- Tests use node:test, Given/When/Then, one concept per test. Run `npm test` before committing.
- Node version: current LTS, pinned in `.nvmrc` (shared with CI).
- Keep `src/template.html` scene order in sync with the interest cards' `data-scene` and the avatar's
  `data-me` indices (test/template.test.mjs guards this). Each scene needs a `data-title` and `data-role`.
- No realistic or drawn likeness of Roy's face online; the avatar is the silhouette from the first site.
- Interest topics are pinned (generic names, see README): space, tinkering, board-games, tabletop-rpg,
  story-games, storytelling. Use exactly these when building the repo-to-interest feature.
