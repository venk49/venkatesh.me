# PROGRESS

Last updated: 2026-12-19

## Built

- Astro static site, single page, no backend (`npm run build` passes)
- Sections: sticky header, hero, three service cards, four-step process, About, FAQ (expandable), contact, footer with privacy notice
- WhatsApp buttons in 7 places: header, hero, each service card (website, AI automation, app), contact, mobile floating button. All pull the number and the four messages from `src/data/site.ts`.
- Analytics hook: each WhatsApp tap sends a `whatsapp_click` event with its button location. It does nothing until an analytics ID is set in `site.ts`.
- Indexing is off: `X-Robots-Tag: noindex` header (`public/_headers`), noindex meta tag, `robots.txt` that allows crawling, no sitemap
- SEO groundwork: page title and description, canonical link, structured data for Chennai, Open Graph image (`public/og.png`, 1200x630)
- Git repo on `main`. `CLAUDE.md` and `PRD.md` record the decisions.

## Draft wording that needs your check

- Process steps (Talk, Quote, Build, Launch and support)
- FAQ answers: "What do I need to provide?" and the cost answer (cost follows PRD section 9)
- Privacy notice text
- Contact email `hello@venkatesh.me` is a guess

## Not tested

- Nothing has been opened in a browser, so the layout is unchecked on phone, tablet and desktop
- No WhatsApp link has been tapped. All of them currently point to the fake number `91XXXXXXXXXX`. F1 and F2 are untested on Android, iPhone and desktop.
- Analytics events are untested (no ID set yet), so F6 is unverified
- Mobile floating button (F3), anchor scrolling under the sticky header (F4) and FAQ keyboard use (F5) are unverified
- No Lighthouse run, so the quality targets (LCP, 90+ scores) are unmeasured
- Link preview in WhatsApp is unchecked
- The noindex header is only confirmed in `dist/_headers`. It is untested on a live Cloudflare Pages site.

## Left before launch

Content only you can supply (shown as yellow `PLACEHOLDER` text on the page or marked in `src/data/site.ts`):

- [ ] WhatsApp number
- [ ] Email address (confirm or replace)
- [ ] Working hours
- [ ] Your photo and a 2 to 3 sentence introduction
- [ ] FAQ answers: timelines, ownership, support after launch, requests to see past work
- [ ] Google Analytics ID (or choose Microsoft Clarity, which needs different code)

Work still to do:

- [ ] Mention "Chennai" in the FAQ (PRD section 12; currently only the headline and About mention it)
- [ ] Test on real phones, including every WhatsApp link (PRD section 14, step 4)
- [ ] Run Lighthouse and fix anything below the targets
- [ ] Create the Cloudflare Pages project, connect venkatesh.me and confirm HTTPS on venkatesh.me and www.venkatesh.me
- [ ] Set up the thevenkatesh.net redirect to venkatesh.me
- [ ] Confirm the live site sends the noindex header
- [ ] Check the link preview by sharing the URL in WhatsApp
- [ ] Remove every placeholder (PRD section 15)
- [x] Push the repo to GitHub (done: venk49/venkatesh.me)
- [ ] Move `src/wrangler.jsonc` to the repo root (from `src/`, its `./dist` path points to `src/dist`)

Later, when you want Google to find the site: remove the noindex header and meta tag, add a sitemap, and set up Search Console (PRD section 12).
