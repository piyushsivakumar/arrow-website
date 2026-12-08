# Arrow Janitorial Services website

The public website for **arrowjanitorservice.com**. It is a plain HTML/CSS/JS site:
no build tools, no monthly fees, loads fast on phones.

## How to change things (no coding needed)

Almost everything you will want to update lives in **one file: `js/content.js`**.

| You want to…                     | Edit in `js/content.js`                     |
|----------------------------------|---------------------------------------------|
| Add the phone, email, address    | `business.phone`, `business.email`, `business.address` |
| Add a testimonial                | add an item to `testimonials`               |
| Add before/after photos          | put photos in `assets/img/`, add to `beforeAfter` |
| Show headline numbers            | fill a `value` in `stats`                   |
| Add founder bios/photos          | `team`                                      |
| Change service areas             | `serviceAreas`                              |
| Show "Insured", "WSIB" badges    | set `insured` / `wsib` to `true` (only once true!) |

Rules the site follows automatically:
- Anything left as `""` is **hidden**, so there are never blank or fake-looking spots.
- `showSamples: true` shows clearly labelled sample cards. **Set it to `false` before launch.**

Wording on the page (headlines, service descriptions, FAQ) is in `index.html`.
Search for the sentence you want to change and edit the text between the tags.

## How edits go live

1. Edit the file on GitHub (pencil icon) or ask Claude to do it.
2. Commit the change.
3. Netlify sees the commit and updates the live site in about a minute.

## Quote form

On Netlify the form works with no setup: submissions appear in
Netlify → Site → Forms, and Netlify can email each one to you
(Forms → Form notifications → Email). Spam is filtered with a hidden "honeypot" field.

## Files

- `index.html` – the home page (all sections)
- `css/styles.css` – the look (brand colours are at the top under `:root`)
- `js/content.js` – business details, testimonials, photos (edit this one)
- `js/main.js` – behaviour (tabs, sliders, animations); you shouldn't need to touch it
- `privacy.html`, `thanks.html` – privacy policy (draft) and form thank-you page
- `netlify.toml` – hosting settings
- `WEBSITE-TODO.md` – what's still missing before and after launch
