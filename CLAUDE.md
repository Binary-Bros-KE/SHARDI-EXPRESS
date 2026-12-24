# Shardi Express website

Marketing site for Shardi Express (customs clearance, freight forwarding, transport; Kenya and East Africa). Parent: Shardi Group. Currently a pitch prototype.

## Commands
- `npm run dev` dev server, `npm run build` output in `dist/`, `npm run preview` serve the build

## Structure
- Static multi-page Vite site, plain HTML/CSS/JS, no framework. Each page is `<name>/index.html`; a new folder with an `index.html` becomes a page automatically.
- `src/partials/` header, footer and bottom banner, pulled in with `<!-- include:name -->` (see `vite.config.js`)
- `src/styles/` one file per section; colours and shared rules are in `base.css`
- `src/map.js` the 3D hero (three 0.149, loaded only on the home page). Keep that version unless you retest colours: lighting and colour management changed in later releases.
- `src/home.js`, `src/tracking.js`, `src/tools.js` page behaviour
- `src/photos/` real photos, matched to slots by file name; `src/scenes.js` draws the placeholder until one exists. Slots are listed in PHOTOS.md.

## Design rules
- Light theme only. Sky #1FABE0, indigo #2F3490, yellow #FFC629, container red #E5452C for active items only.
- Flat colour. No gradients, no drop shadows, no rounded cards, no scroll fade-ins.
- Archivo, wide for headings. Sentence case.
- Respect `prefers-reduced-motion`. Check 390, 720 and 1440 px widths.

## Still sample or missing
- Address, phone, email, opening hours, social links (footer partial and contact page)
- Tracking uses sample data in `src/tracking.js`
- Quote form does not send (`startQuote` in `src/tools.js`)
- Service promises and the customs checklist need the client's confirmation
- `noindex` is set in every page head: remove at launch
