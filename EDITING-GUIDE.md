# Zero Middles — Editing Guide

Most changes only need **one file**: `src/siteContent.js`.

## Edit text, images, and links (`src/siteContent.js`)

| What you want to change | Where in `src/siteContent.js` |
| --- | --- |
| Brand name & logo | `brandName`, `logo` |
| Navbar links & CTA button | `navigation`, `navCta` |
| Hero headline, paragraph, button & image | `hero` |
| Services section heading & cards | `servicesSection`, `services` |
| About title, paragraphs & button | `about` |
| Founder name, bio, role, button & photos | `founder` (`desktopImage` / `mobileImage`) |
| Testimonials heading & quotes | `testimonialsSection`, `testimonials` |
| Contact form text, options & endpoint | `contact` |
| Social icons & profile URLs | `socials` |
| Footer links & copyright name | `footer` |

### Adding or editing a service card

Copy one `{ image, title, subtitle }` block inside `services`, paste it below the others, add a comma between blocks, and update the values.

### Adding or editing a testimonial

Each entry in `testimonials` supports `name`, `quote`, and an optional `detail` line (shown beneath the quote when present).

### Replacing images

Swap files inside `src/assets/` using the same filenames, or import a new file at the top of `src/siteContent.js` and assign it to the relevant field.

## Edit colors, fonts, and spacing (`src/styles.css`)

Open `src/styles.css` and edit the `:root` block at the very top:

- **Colors & fonts:** `--font-sans`, `--font-serif`, `--bg`, `--ink`, `--ink-muted`, `--line`
- **Desktop section spacing:** `--hero-space-top`, `--hero-space-bottom`, `--services-space-top`, etc.
- **Mobile section spacing:** inside the `@media (max-width: 760px)` block right beneath `:root`
- **Section gaps:** `--services-gap`, `--about-gap`, `--testimonials-gap`, `--contact-gap`, `--footer-gap`

## Edit page layout or SVG icons (`App.jsx`)

Sections in `App.jsx` appear in the same top-to-bottom order as the website, with clear comments marking each block (`HEADER`, `1. HERO`, `2. SERVICES`, `3. ABOUT`, `4. FOUNDER`, `5. TESTIMONIALS`, `6. CONTACT FORM`, `7. SOCIAL LINKS`, `8. FOOTER`).
