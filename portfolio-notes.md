# Joyce’s portfolio

## Approved direction

The design is a quiet, forest-inspired editorial page. Joyce’s name is the
primary heading, followed immediately by “GIS developer and researcher.”
The introduction is compact, left aligned and green, with an original meadow
SVG across its lower edge and right side. About uses an asymmetric heading and content
layout with simple rows for areas of experience.

The reference image supplied by Joyce informs the continuous green backdrop,
layered leaf colors and occasional pink, red and blue accents. The original
artwork is not reproduced, traced or embedded. The SVG is decorative, not a
portrait, project image or illustration of Joyce’s professional work.

### Organic visual hierarchy

Joyce requested that the entire page feel like a garden, with important content
acting as its flowers. Short directional SVG marks create a field of grass across
the introduction’s lower edge and right side, while an irregular painted edge connects the
green introduction to the cream About section. A faint leafy branch grows along
the desktop About margin; small colored buds mark the three areas of expertise.
The career goal has a restrained pink underline. These details guide the eye
toward the name, role and supplied experience without adding decorative wording.

Adjust `--grass-opacity` and `--edge-opacity` in `style.css` to change texture
strength. Keep the center of the reading area quiet. The strokes are abstract,
original paths, not copies of the supplied painting.

### Meadow and clouds refinement

The latest reference guides a simpler open landscape: layered green meadow,
short curved grass strokes, two warm-white clouds and seven tiny wildflowers.
The previous large flowering plant and long background strokes are removed.
The clouds and flowers are deliberately simple; no photo texture, complex filter
or copy of the supplied painting is used. All artwork remains inline SVG.
The desktop grass rises at the right and continues across the bottom. On phones
it becomes a shallow ground strip beneath the text, with small clouds above it.
The name, role and paragraphs keep a plain dark-green reading background.

## Palette and typography

| CSS variable | Color | Purpose |
| --- | --- | --- |
| `--primary` | `#204D20` | Hero background, headings and dark green text |
| `--secondary` | `#628548` | Decorative foliage |
| `--surface` | `#AFBA91` | Decorative foliage and button borders |
| `--background` | `#F8F6EB` | Page background and hero text |
| `--accent-blue` | `#4B5478` | Expertise marker and keyboard focus |
| `--accent-red` | `#982F30` | Small floral details and section rule |
| `--accent-pink` | `#EDD1C3` | Decorative flower |
| `--highlight` | `#F3E5B4` | Decorative flower centers |

Body text uses `--text` (`#253B29`) and `--text-muted` (`#4E604C`) on cream.
Pale colors and secondary green are not used for body text on cream.
Georgia is used for the name and headings; the operating system’s sans-serif
font is used for body text, buttons and navigation. No fonts are downloaded.
Body text and supporting text are at least 1rem; browser zoom remains enabled.

## Files and editing

- `index.html`: all visible wording and page structure. Edit the paragraphs,
  headings and experience rows here. The botanical SVG is inline and decorative.
- `style.css`: all styling. The `:root` block at the top contains shared colors,
  fonts, page width and spacing. Responsive rules are near the end.
- `assets/`: future approved CV and project images. `.gitkeep` retains this empty
  folder in Git; it is not part of the visible page.
- `portfolio-notes.md`: these design decisions, editing guidance and pending work.

No JavaScript is needed. Navigation and buttons use ordinary anchor links.
Optional movement includes smooth anchor scrolling, short button color/arrow
transitions and one small four-second cloud drift on page load.
There is no looping animation or moving background. All motion is limited to
users who have not requested reduced motion; the default decoration is static.

Open `index.html` in a browser from Windows File Explorer. No local server,
installation or build is needed. Relative links also support GitHub Pages.
Keep filenames and link capitalization identical and use forward slashes.

## Content and pending additions

All visible biographical facts come from Joyce’s brief. The opening paragraph
uses the approved plan’s exact text. About describes the supplied spatial
analysis, Web GIS and UX research experience, career goal and interest in hiking.
No jobs, qualifications, dates, project outcomes or external links were added.

### CV

No CV file or public-sharing approval has been supplied. Do not show a placeholder
button. Once Joyce supplies and approves the file, put it in `assets/`, then add
a real relative download link in `.hero-actions`. Label it “Download CV,” give
it a filled cream background and dark green text, and place it before the
secondary About and Projects links. Verify the actual filename before linking.

### Projects

There are no supplied projects yet. An HTML comment marks their future position
between Home and About; no empty section or Projects navigation link is visible.
When content arrives, add a section with `id="projects"`, a Projects heading and
stacked editorial rows. Each row can include a real title, Joyce’s role,
description and approved destination. Only use images supplied or approved for
the project, with meaningful alternative text. Keep descriptions at least 1rem.
Add Projects to the navigation and “View projects” to the hero only then.

### Contact

No public contact details have been provided. The footer currently contains only
Joyce’s name and a Back to top link. Add approved contact details in this footer,
give it `id="contact"`, and add a Contact navigation link once the content exists.
Do not add example addresses, social profiles or a nonfunctional contact form.

## Responsive and accessible behavior

- The header is sticky with an opaque cream background and wrapping navigation.
- A keyboard-visible Skip to content link moves focus to the main content.
- All interactive links have visible focus and comfortable touch areas.
- Anchor and focus offsets leave room below the sticky header.
- The name can use the available width; it has no forced line break.
- The hero has no full-screen minimum height. Its height follows its content.
- Below 56rem, sections use one reading column and the About margin plant is
  omitted. The meadow becomes a shallow strip and the clouds become smaller.
- Experience rows stack below 40rem. Longer text grows naturally.
- Decorative SVGs are hidden from assistive technology and cannot receive focus.
- Future meaningful images need alt text; decorative images should use empty alt.
- The page has no third-party libraries, trackers, remote assets or network calls.

## Browser review

1. Open `index.html` directly in Edge, Chrome or Firefox on Windows.
2. Check the name, role and experience wording, then scroll through About.
3. Try Home, About, About me and Back to top; headings should remain visible.
4. Press Tab to reveal Skip to content and continue through all links.
5. Narrow the window to a phone width and check for horizontal scrolling.
6. Increase browser zoom to 200% and check that text and navigation still fit.
7. Review the page with reduced motion enabled in your system settings.

Publishing and Git actions remain Joyce’s responsibility. Nothing is committed,
pushed or published by this implementation.

## First-version checks

Verified in Chrome on Windows by opening the local HTML file: desktop layout,
375px phone preview, Home and About navigation, sticky header and visible keyboard
focus. Checked that all current links resolve and that the site loads no remote
resources. Text/background color pairs have calculated contrast ratios from
6.25:1 to 11.16:1, above the 4.5:1 body-text target. Safari, Firefox, other operating
systems and a published GitHub Pages deployment have not been directly tested.

## Background browser checks

Joyce prefers all browser verification to run in the background without taking
over the mouse, keyboard, active tabs or visible browser windows. Use a separate
headless browser session by default. The installed Chrome and existing test
tooling support this; the website itself still has no dependencies or build step.

The meadow version was checked in headless Chrome at widths of 320, 375, 768,
896 and 1366 pixels. No horizontal overflow, page errors or external requests were
found. The name fits, clouds avoid the role and description, and About navigation
leaves its heading below the sticky header. Keyboard skip navigation works and
has visible focus. Reduced motion disables the cloud animation; otherwise it
runs once for four seconds. Desktop and phone screenshots were visually reviewed.
