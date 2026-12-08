# MediReach company website

The public website for MediReach. It is separate from the MediReach Web Platform.

## View it
**Quickest:** open `dist/index.html` in a browser. Nothing to install.

**Local server** (needs Node.js 18 or newer, no packages to download):

    npm start        # builds, then serves http://localhost:4173

After editing anything in `src/`, run `npm run build`. Do not edit `dist/` by hand: it is overwritten.

## Settings: `src/site.config.mjs`
| Setting | What it does |
|---|---|
| `platform.loginUrl`, `platform.registerUrl` | Where Log in and Get started go. Empty shows a "not connected yet" page. |
| `formEndpoint` | Where forms are POSTed as JSON (`type`, plus the field values). **Empty means nothing is sent**, and visitors are told so. |
| `contact.email`, `contact.isPlaceholder` | Replace the sample address, then set `isPlaceholder: false`. |
| `social` | Profile links. Empty ones show a "not set up yet" message. |
| `siteUrl` | Your live address. Adds canonical tags, `sitemap.xml` and `robots.txt`. |
| `crisis` | Hotline numbers shown on every page. |

The form endpoint can be your own server or a form service. It must allow requests from your domain (CORS),
return a 2xx status on success, and validate and rate-limit input itself.

## Project layout
    src/content/en.mjs      all page wording
    src/components.mjs      header, footer, forms, cards, accordion
    src/pages/              one template per page
    src/illustrations.mjs   inline SVG illustrations
    src/assets/             styles (design tokens at the top), script, fonts, logo
    scripts/                build and preview server
    dist/                   the finished website (upload this to any static host)

## Adding Filipino later
1. Copy `src/content/en.mjs` to `fil.mjs`, set `lang: "fil"`, translate the values.
2. Add `"fil"` to `locales` in the config and build. Pages appear under `dist/fil/`.
3. Add a language switcher link in the header (not included yet).

## Check before launch
- [ ] **Logo:** a white cross on red resembles the Swiss flag and is the colour reverse of the Red Cross emblem.
      RA 10530 prohibits imitations of the Red Cross emblem that are likely to cause confusion. Ask a lawyer before launch or trademark filing.
- [ ] The platform really does hide individual answers, results and messages from schools.
- [ ] You have a real process for verifying professional identity and licences before listing.
- [ ] Messaging response times and an escalation protocol for high-risk cases are defined.
- [ ] Handling of students under 18 (parental consent) is decided.
- [ ] Replace the sample "Our story", draft partnership requirements and draft privacy notice.
- [ ] Re-check the hotline numbers (NCMH 1553 / 1800-1888-1553, emergency 911).

Fonts: Bricolage Grotesque and Figtree (SIL Open Font License, files in `src/assets/fonts`).
