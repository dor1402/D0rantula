# Decisions: the site

## No framework and no build step

Since 2026-12-22.

- **Decision:** pages are plain HTML and CSS, served as they are from the root of `dev`.
- **Why:** the design is one static page and needs no JavaScript. The cost is that the four book
  covers repeat some markup in `index.html`.

## The site's text wins over the design canvas

Since 2026-12-23.

- **Decision:** the page leaves out text that the original design has: the tagline, the shelf
  note, and the details under each timeline entry. The project names and titles also differ.
- **Why:** the owner cut and reworded them on purpose. Do not restore them from the design.

## A book links to its repo only when the repo is public

Since 2026-12-23.

- **Decision:** a book says "Repository to follow" until its repo is public and has code on its
  default branch. From the second link on, each link gets its own `aria-label`, like "Harness
  repository".
- **Why:** visitors get a "not found" page for a private repo. Screen readers can list links
  without the text around them, so several links named "Repository" cannot be told apart.

## HTML is formatted at a width of 120

Since 2026-12-22.

- **Decision:** prettier uses a width of 120 for `.html` files and its default for the rest.
- **Why:** at the default width, wrapping alone pushed the full page over the 500-line limit.
