# Zero Middles — easy editing guide

This project has been arranged so everyday website changes can be made in **one file**.

## The one file to edit most of the time

Open:

`src/siteContent.js`

It contains the website's editable content in clearly named groups. You can change the words between quotation marks without changing the page layout.

### What can I change there?

| What you want to change | Where to look in `siteContent.js` |
|---|---|
| Brand name | `brandName` |
| Hero title and button | `hero` |
| Navigation labels and destinations | `navigation` and `navigationButton` |
| Email, phone, website, WhatsApp | `contact` |
| About section text | `about` |
| Founder name, bio, button and photo | `founder` |
| Testimonials | `testimonials` |
| Property cards | `properties` |
| Social profile links | `socials` |
| Footer labels | `footer` |

## Common edits — step by step

### 1. Change the main heading
Find `hero` and edit `firstLine`, `secondLine` and `button`.

### 2. Change the founder photograph
Find `founder` and replace the value after `image:` with your image URL.

### 3. Change a property card
Find `properties`. Each `{ ... }` block is one card. Change its `image`, `title` and `subtitle` values. Each card also includes an arrow button that links visitors to the contact form.

To add another card, copy one complete property block, paste it below the others, add a comma between blocks, then change the details.

### 4. Change a testimonial
Find `testimonials`. Each block has a `name`, `quote` and `detail`. Replace the sample wording with a real, approved testimonial.

### 5. Change social links
Find `socials`. Change only the `href` value to the correct profile URL. Keep the `network` value unchanged unless you are intentionally changing the icon.

### 6. Change contact details
Find `contact`. Update your email, phone, website and WhatsApp details there. The form endpoint is also stored there.

**Contact form note:** The form uses FormSubmit. The receiving email address must complete FormSubmit's one-time activation email before submissions can be delivered. The form has not been live-tested from this project.

## Where the design lives

- `src/styles.css` controls the page design.
- `src/App.css` contains small browser and accessibility defaults.
- At the **very bottom** of `src/styles.css`, find `SIMPLE DESIGN CONTROLS` to adjust the main theme colours and card corner radius.
- `src/App.jsx` contains the page structure and interactive features. Each section is numbered and commented in page order. You normally do not need to edit it just to change text or images.

## How to preview your changes

1. Open the project folder in VS Code.
2. Open a terminal in that folder.
3. Run `npm install` once if dependencies are not installed.
4. Run `npm run dev`.
5. Open the local address shown in the terminal (usually `http://localhost:5173`).
6. Save a file to see the browser refresh.

## Important reminders

- Keep quotation marks around text values.
- Keep commas between items in lists.
- Do not remove the `{ }`, `[ ]` or `:` punctuation around the data structure.
- Keep a backup copy before making a large change.
- Property listings and testimonials currently contain sample/demo content. Replace them with accurate information before publishing.


## Property cards

Edit the `properties` list in `src/siteContent.js`. Each card now uses only three fields:

- `image` — the background photo URL
- `title` — the main card title
- `subtitle` — the smaller line beneath the title

There are no status tags, prices, or property-fact badges on the cards. The card button links to the contact form. The hero image uses the first card image; changing that image also changes the hero visual.

## Brand and theme

The navbar brand links to the top of the page. The theme switch has been removed, and the unregistered-mark symbol has been removed from the navbar and footer.
