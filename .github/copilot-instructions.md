# Regard & Patrimoine

## Project shape

This repository is a framework-free static showcase site. It consists of:

- `index.html`: the one-page home experience (hero, about, project carousel, and footer/contact).
- `projects/project-{1,2,3}.html`: the current detail pages reached from the carousel.
- `css/style.css`: all shared layout, component, animation, and responsive styles.
- `js/script.js`: shared scroll-reveal behavior and the project carousel.
- `docs/`: brand assets in SVG, PNG, JPG, and PDF formats.
- `assets/`: source photography and additional site images.
- `INSTRUCTIONS.md`: the original French design brief and content requirements.

There is no package manifest, build pipeline, test runner, or linter. Changes are served directly as HTML/CSS/JavaScript.

## Running and validating locally

There is no project-specific start command. For a local HTTP server, from the repository root run:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000/`. This is preferable to opening `index.html` with `file://` when validating relative asset paths and in-page navigation.

There is currently no automated test suite or lint command. Validate changes in both the home page and the project pages by opening:

- `/index.html`
- `/projects/project-1.html`
- `/projects/project-2.html`
- `/projects/project-3.html`

Check desktop and mobile widths; the responsive breakpoint is primarily `900px`, with an additional mobile breakpoint at `640px`.

## Architecture and page behavior

- The home page is anchored-navigation-based: `#home`, `#about`, `#projects`, and `#contact` live in `index.html`.
- The fixed header sits above the full-height sections. The hero is transparent/over the normal page background rather than having a separate header color treatment.
- The project carousel is a translated flex track in `js/script.js`; card width and gap are coupled to `getCardWidth()` and the `project-track` CSS.
- Shared JavaScript is loaded by both the home and project pages. Carousel selectors simply have no effect on detail pages because their elements are absent.
- Scroll reveals use the `.reveal` class plus `IntersectionObserver`; elements become visible only after `script.js` adds `.visible`.
- Project detail pages intentionally share the same `css/style.css` and use `../`-relative paths for CSS, JavaScript, logos, and other shared assets.

## Repository conventions

- Keep user-facing copy in French, matching the existing navigation, headings, and the design brief.
- Preserve the visual identity: Montserrat Alternates, 400/500/600/700/800; black `#000000`, dark contrast `#353638`, gray contrast `#757776`, and white `#FFFFFF`.
- Use the CSS custom properties in `:root` for the core palette, borders, shadows, and muted text rather than introducing ad-hoc color values.
- Keep the logo source under `docs/SVG/`; SVG is the preferred brand asset. Confirm casing carefully in HTML: the repository folder is `docs/SVG`.
- Update both the carousel card and its corresponding detail page when changing a project's title, artwork, or link target.
- Use the existing `.container`, `.section`, `.eyebrow`, `.reveal`, and project-specific classes before creating one-off layout wrappers.
- Preserve accessible names and text alternatives for navigation, carousel controls, project cards, and meaningful images.
- Placeholder/lorem ipsum content is still present in the about copy, project descriptions, and contact area. Retain or replace it consistently instead of introducing a partially unrelated content style.
- External photography currently uses Unsplash URLs. If an image is moved to `assets/` or `docs/`, update every corresponding CSS background or `<img src>` reference rather than leaving mixed stale URLs.
