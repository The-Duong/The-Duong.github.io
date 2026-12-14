# the-duong.github.io

Personal academic website of Duong T. Do (Alex). It is plain HTML, CSS and JavaScript, with no build step, served by GitHub Pages.

## Files

- `index.html`: all the content (bio, highlights, research, publications, experience, service).
- `assets/css/style.css`: styles, including the light and dark themes.
- `assets/js/main.js`: theme toggle, publication filters and the active-section menu highlight.
- `assets/favicon.svg`: the browser tab icon.

## Common edits

- **Add a paper:** copy an `<article class="pub" ...>` block in `index.html` into the right group and set its two attributes.
  - `data-area` is one of `qml`, `net`, `agent`, `opt` or `early`.
  - `data-status` is one of `published`, `review`, `preprint` or `progress`.

  The filter counts and the research-card counts update automatically.
- **Add a photo:** save it as `assets/profile.jpg`, then swap the `<div class="avatar">` block near the top of `index.html` for the `<img>` tag shown in the comment above it.
- **Publish changes:** commit and push to `main`. GitHub Pages redeploys in about a minute.
