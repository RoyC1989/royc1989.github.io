# royc1989.github.io

My personal homepage: who I am, what I'm into, and the projects I have going on.
Live at <https://royc1989.github.io/>.

## How it works

- `src/template.html` holds all the text and the interest illustrations. Edit it like a normal web page.
- `src/style.css` is the styling; `src/favicon.svg` is the tab icon.
- `scripts/build.mjs` fetches my public GitHub repos and writes `dist/` (the page, its stylesheet and the favicon).
  The pure helpers live in `scripts/site.mjs`; tests are in `test/`.
- A GitHub Action tests, builds and deploys on every push to `main` and once a day,
  so new repos and activity show up without touching this repo.

No dependencies; just Node (see `.nvmrc`).

```sh
npm test
npm run build      # optional: GITHUB_TOKEN=... for a higher API rate limit
```

## Which projects show up

Every public repo I own, newest activity first, except:

- forks and archived repos,
- repos with the topic `hide`,
- this repo itself.

The card text is the repo's GitHub description, so give each public repo one.

## Interest illustrations

Each interest has a small animated "system" in `src/template.html` (`<svg class="scene">`).
The page cycles through them, hovering an interest card shows its own, and clicking skips ahead.
`#scene-0` … `#scene-5` in the URL picks the starting one. The order of the scenes must match the
order of the interest cards (`data-scene`); `npm test` checks this.

The avatar next to the greeting (my old silhouette) sits in a room with a prop per interest (`data-me`).
As soon as the page scrolls, the avatar, greeting and tagline morph into a frosted bar at the top, with the
scene's `data-role` ("part-time wizard", "space explorer", …) under my name.

## Interest topics (planned)

To link a project to an interest, give the repo one or more of these GitHub topics.
The site doesn't use them yet; they are pinned so repos can be tagged ahead of time.

| Interest | Topic |
|---|---|
| Space | `space` |
| Tinkering | `tinkering` |
| Board games with a theme | `board-games` |
| Tabletop RPGs | `tabletop-rpg` |
| Story-driven games | `story-games` |
| A good story, anywhere | `storytelling` |
