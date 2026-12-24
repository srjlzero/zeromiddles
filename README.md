# Zero Middles website

A clean React + Vite landing page organized so any text, link, image, or spacing value is quick to find and edit manually.

## Quick start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Project structure

- `index.html` — page title, meta tags, and light/dark favicons.
- `main.jsx` — entry point that loads `App.jsx` and `src/styles.css`.
- `App.jsx` — page sections in top-to-bottom order plus SVG icons.
- `src/siteContent.js` — **all editable website text, links, images, service cards, testimonials, and form options.**
- `src/styles.css` — clean stylesheet with an easy `:root` design & spacing panel at the top.
- `src/assets/` — local logo SVGs and images (`blk.svg`, `wt.svg`, `heroPng.png`, `founder1.png`, `founder1.jpeg`).

See `EDITING-GUIDE.md` for step-by-step instructions on changing specific items.

## Contact form

The form submits via FormSubmit to `contact.formEndpoint` in `src/siteContent.js`. FormSubmit requires a one-time email confirmation from the recipient address before delivering submissions.
