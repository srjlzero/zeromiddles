# Zero Middles website

A React/Vite website. The project has been organised to make routine content updates easier.

## Start here

**For most edits, open `src/siteContent.js`.** It contains the text, images, property cards, testimonials, social links and contact details in one place.

Read `EDITING-GUIDE.md` for simple step-by-step instructions, including how to change the founder image, add property cards and update testimonials.

## Project structure

- `src/siteContent.js` — editable website content (start here).
- `src/App.jsx` — page sections and interactive behaviour, labelled with comments.
- `src/styles.css` — visual design and responsive styles.
- `src/App.css` — small browser and accessibility defaults.
- `blk.svg`, `wt.svg` — supplied brand marks.

## Run locally

```bash
npm install
npm run dev
```

Use the local URL printed in the terminal to preview the site.

## Contact form

The form submits through FormSubmit to the address configured in `src/siteContent.js`. FormSubmit requires a one-time email activation from the recipient before it can deliver enquiries. Live delivery has not been tested here.

## Before publishing

Replace sample property details and sample testimonials with accurate, approved content.
