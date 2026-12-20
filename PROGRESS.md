# PROGRESS

Last updated: 2026-12-20

## Built

- Astro static site, single page, no backend (`npm run build` passes)
- Sections: sticky header, hero, three service cards, four-step process, About, FAQ (expandable), contact, footer with privacy notice
- WhatsApp buttons in 7 places: header, hero, each service card (website, AI automation, app), contact, mobile floating button. All pull the number and the four messages from `src/data/site.ts`.
- Analytics hook: each WhatsApp tap sends a `whatsapp_click` event with its button location. It does nothing until an analytics ID is set in `site.ts`.
- Indexing is off: `X-Robots-Tag: noindex` header (`public/_headers`), noindex meta tag, `robots.txt` that allows crawling, no sitemap
- SEO groundwork: page title and description, canonical link, structured data for Chennai, Open Graph image (`public/og.png`, 1200x630)
- Git repo on `main`. `CLAUDE.md` and `PRD.md` record the decisions.

## Content filled (2026-12-20)

- WhatsApp number, email, working hours, About intro, photo (metadata stripped) and all FAQ answers now come from Venkatesh
- "Chennai" added to the cost answer in the FAQ
- No placeholders remain on the page
- Privacy notice mentions analytics only once an analytics ID is set

## Draft wording that needs your check

- Process steps (Talk, Quote, Build, Launch and support)
- FAQ answer "What do I need to provide?" and the cost answer
- Privacy notice text

## Not tested

- Nothing has been opened in a browser, so the layout is unchecked on phone, tablet and desktop
- No WhatsApp link has been tapped. F1 and F2 are untested on Android, iPhone and desktop.
- Analytics events are untested (no ID set yet), so F6 is unverified
- Mobile floating button (F3), anchor scrolling under the sticky header (F4) and FAQ keyboard use (F5) are unverified
- No Lighthouse run, so the quality targets (LCP, 90+ scores) are unmeasured
- Link preview in WhatsApp is unchecked
- The noindex header is only confirmed in `dist/_headers`. It is untested on a live Cloudflare Pages site.

## Left before launch

Needs you:

- [ ] Confirm the hello@venkatesh.me mailbox or alias exists in Zoho
- [ ] Set up analytics later (Google Analytics ID, or Microsoft Clarity, which needs different code)

Work still to do:

- [ ] Test on real phones, including every WhatsApp link (PRD section 14, step 4)
- [ ] Run Lighthouse and fix anything below the targets
- [ ] Create the Cloudflare Pages project, connect venkatesh.me and confirm HTTPS on venkatesh.me and www.venkatesh.me
- [ ] Set up the thevenkatesh.net redirect to venkatesh.me
- [ ] Confirm the live site sends the noindex header
- [ ] Check the link preview by sharing the URL in WhatsApp
- [x] Remove every placeholder (PRD section 15)
- [x] Push the repo to GitHub (done: venk49/venkatesh.me)
- [x] Move `wrangler.jsonc` to the repo root so `./dist` points at the build output

Later, when you want Google to find the site: remove the noindex header and meta tag, add a sitemap, and set up Search Console (PRD section 12).
