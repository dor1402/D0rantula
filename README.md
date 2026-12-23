# Dorantula site

The source of the Dorantula portfolio site: plain HTML and CSS, with no build step. The design
system page, [design-system/](design-system/index.html), shows the tokens and components.

## View it locally

```bash
python3 -m http.server
```

Then open <http://localhost:8000/> for the site, or <http://localhost:8000/design-system/> for the
design system.

## Checks

Needs Node 24.

```bash
npm ci
npm run check
```

## Releases

GitHub Pages serves the root of `dev`, so a merge to `dev` is a release.

The rules for changing the code are in [CLAUDE.md](CLAUDE.md).
