# Presentations

This Slidev workspace contains two decks:

| Deck | Entry | Run |
|---|---|---|
| Developer Productivity | `slides.md` | `yarn dev` |
| Mel Mascot — hackathon showcase | `mel-mascot.md` | `yarn dev:mel` |

## Mel Mascot deck

```sh
# live dev server
yarn dev:mel

# production build in dist/mel-mascot
yarn build:mel

# PDF / PNG export (requires Playwright: yarn add -D playwright-chromium)
yarn export:mel
```

The deck has **18 main slides + 5 backup slides**. It is written for a
6–8 minute hackathon demo showcase. Visuals are custom CSS/SVG and the
`MelMascot` component; there are no external image requirements. The shared
`style.css` is scoped under `.mel-deck` so the Developer Productivity deck is
not affected.

**Editing `mel-mascot.md`:** layout config lives in the global headmatter
`defaults` block (`layout: default`, `class: mel-deck`). Do not add per-slide
frontmatter blocks — Prettier/markdownlint in editors such as LazyVim insert
blank lines around them on save, which makes Slidev render `layout: ...` as
slide text. `yarn check:mel` guards against this.

Claims in the deck follow the project docs at `~/code/mel-mascot`: working
features are marked **Built**, future work from the design specs is marked
**Next**, and the repeated install/delete memory test is marked **CHECK** until
it runs on hardware.

Learn more about Slidev at <https://sli.dev/>.
