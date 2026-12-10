# BioCommons website

Static website for **BioCommons**, a conference series on citizen science, open science and biodiversity monitoring.
Live at **https://biocommons.in/** · repository `sahyafoundation/BioCommons`, branch `master`.

Plain HTML, CSS and JavaScript: no build step. Open `index.html` in a browser to preview.

## Pages

| Address | File | What's on it |
|---|---|---|
| `/` | `index.html` | Home: hero, YouTube teaser, "Road to Thrissur" (the 2026 meetups), editions timeline, organisers |
| `/2026/` | `2026/index.html` | BioCommons 2026: about, teaser video, what's on, **draft programme** (no times), organising institutions, organising team, community partners, venue map, contact |
| `/meetups/` | `meetups/index.html` | iNaturalist Kerala meetups 2026 archive: map with GPS points, then each meetup's details, group photos, field activities and posters |

## Files

```
index.html               home page
2026/index.html          BioCommons 2026 page
meetups/index.html       iNaturalist Kerala meetups archive
css/style.css            all styles (brand colours and fonts at the top)
js/main.js               menu, partners grid, meetup cards, galleries, lightbox, map, countdown
js/partners.js           community partners list (edit this to add partners)
js/meetups.js            meetup details and GPS points (map + home page cards)
js/meetup-photos.js      photo list for each meetup (file, category, caption)
assets/                  logos, butterfly, favicon, social image
assets/meetups/<id>/     meetup photos (1600 px) and thumb/ copies (640 px)
CNAME                    custom domain for GitHub Pages (biocommons.in), keep it
.nojekyll                tells GitHub Pages to serve files as they are, keep it
```

The map uses Leaflet (loaded from cdnjs) with OpenStreetMap tiles. The teaser video is embedded from YouTube (`qR_SbvthBYo`).

## Publish (GitHub Pages + biocommons.in)

1. Commit the files in this folder to the repository root (keep `.nojekyll` and `CNAME`).
2. **Settings → Pages**: *Deploy from a branch*, branch **master**, folder **/ (root)**.
3. Custom domain: **biocommons.in**. Tick **Enforce HTTPS** once GitHub has issued the certificate.
4. DNS at the domain registrar:
   - `A` records for `biocommons.in`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - `CNAME` for `www`: `sahyafoundation.github.io`

## Add a community partner

1. Put the logo in `assets/partners/` (PNG/JPG/SVG, transparent or white background).
2. Add a line to `js/partners.js`, **before WalkWithVC Community** (it always stays last):
   `{ name: "Organisation Name", logo: "../assets/partners/file.png", url: "https://their-site.org" },`
   `logo` and `url` are optional.

## Add a meetup to the archive

1. Make a folder `assets/meetups/<id>/` with the photos (about 1600 px on the long side) and a `thumb/` folder with small copies (about 640 px).
2. Add the meetup to `js/meetups.js` (date, venue, organisers, `lat`/`lng` GPS point, `cover` photo).
3. List its photos in `js/meetup-photos.js` with `cat` set to `group`, `field` or `poster`, and a `caption`.
4. Add a row to the GPS table in `meetups/index.html`.

## Update the programme

The draft programme is written directly in `2026/index.html` (section `id="programme"`). Each block is a `<div class="blk">` with a heading and a list of sessions. No times are shown while the schedule is a draft.

## Add a new BioCommons edition

Copy the `2026/` folder (e.g. to `2027/`), update its content, and add an entry to the "BioCommons editions" list on the home page.

## Accessibility and motion

The site uses no decorative animation. Photos open in a keyboard-friendly viewer (arrow keys, Esc, focus kept inside), and photo tabs work with the arrow keys.

## Licence

Content: [Creative Commons Attribution-ShareAlike 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
Partner and organiser logos remain the property of their owners. Meetup photos and posters © their photographers and the meetup organisers.

Website built and maintained by Wikimedia Biodiversity Taskforce and Sahya Digital Conservation Foundation.
