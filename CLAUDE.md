# Dorantula site

The portfolio site, served by GitHub Pages from the root of `dev`. What it is and how to view
it: [README.md](README.md). This file holds the rules for changing it.

## Layout

| Path                    | Holds                                                                                                     |
| ----------------------- | --------------------------------------------------------------------------------------------------------- |
| `index.html`            | The site                                                                                                  |
| `favicon.svg`           | The browser tab icon                                                                                      |
| `styles/tokens.css`     | Every color, font, type size, section spacing, line pattern and motion curve                              |
| `styles/base.css`       | The page, links, focus, headings, smooth scroll and reduced motion                                        |
| `styles/components.css` | The page layout and the components                                                                        |
| `styles/book.css`       | The paperback and the fixed pixel measures inside its drawing                                             |
| `styles/covers.css`     | Color and motion of the Harness, Telemetry Optimization and Digital World covers, seen on the site itself |
| `design-system/`        | Every token and component but those covers, by name. `style.css` styles that page only                    |
| `tests/`                | Checks over the pages: links and tokens                                                                   |
| `docs/decisions/`       | Design decisions, with the reason for each. Read them before you change the site                          |

## Rules

1. Pages are plain HTML and CSS: no JavaScript, no framework, no build step.
2. Raw colors go only in `styles/tokens.css`. Other files use its tokens. `favicon.svg`
   repeats two token colors, because an icon cannot read tokens.
3. A new token is also shown on `design-system/`.
4. Component styles live in `styles/`, not in a page. An inline style only sets `--delay`,
   `--sway-delay` or `--sample`.
5. URLs are relative, never starting with `/`.
6. Fonts come from Google Fonts.
7. Nothing animates or transitions under reduced motion.
8. Our `.html`, `.css` and `.mjs` files stay within 500 lines.
9. A merge to `dev` is a release.

## Checks

CI runs these, then fails if one of our `.html`, `.css` or `.mjs` files is over 500 lines:

```bash
npm ci
npm run check
```

To add a page to the checks, add it to the `lint:html` script in `package.json` and to `pages` in
`tests/links.test.mjs`, and add the page file or its folder to the `lint:format` script. A new
folder of style files is also added to the `lint:css` and `lint:format` scripts.
