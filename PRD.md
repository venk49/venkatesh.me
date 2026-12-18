# PRD: venkatesh.me services website

**Owner:** Venkatesh
**Version:** 1.0
**Date:** 18 December 2026

Items marked **[Assumed]** are defaults that can be changed. Items marked **[Needed]** must come from Venkatesh before launch.

## 1. Summary

A single-page website that explains three services (website development, AI automation and app development) and gets Chennai business owners to start a WhatsApp conversation.

## 2. Confirmed decisions

| Decision | Choice |
|---|---|
| Format | Single page |
| Main customer | Businesses in Chennai |
| Main action | Message on WhatsApp |
| Past work | Not shown. No Work or portfolio section. |
| Search engines | Not indexed for now. See section 12. |

## 3. Goals

1. A visitor understands what is offered, and that it is for Chennai businesses, within a few seconds.
2. A visitor can start a WhatsApp enquiry in one tap from any point on the page.
3. The page gives Venkatesh a credible link to share with prospects.

**Main measure:** number of WhatsApp button taps per month.
**Secondary measure:** taps as a percentage of visitors. Set targets after the first month of real data.

## 4. Audience

Owners of small businesses in Chennai. **[Assumed]** They typically:

- have no website, or an outdated one
- lose time on repeated manual work such as replies, follow-ups and data entry
- need a simple app for their staff or customers
- browse on a phone and may not be technical

## 5. Scope

### In version 1

- One responsive page in English **[Assumed]**
- WhatsApp as the main call to action, with email as a backup **[Assumed]**
- A short privacy notice
- Local SEO and visitor analytics

### Not in version 1

- Work or portfolio section, case studies and testimonials
- Blog, client login, online payment or admin panel
- Enquiry form or call-booking calendar
- Separate pages for each service
- Tamil version

## 6. Page structure

| # | Section | Purpose | Content |
|---|---|---|---|
| 1 | Header | Navigation | Name, links to Services, Process, About, FAQ, and a WhatsApp button. Stays visible while scrolling. |
| 2 | Hero | Say what is offered and where | Headline, one supporting sentence, WhatsApp button, "See services" link |
| 3 | Services | Help visitors find their need | Three cards (section 7) |
| 4 | Process | Remove uncertainty | Talk, Quote, Build, Launch and support |
| 5 | About | Build trust | Photo, short introduction, based in Chennai. Makes clear the client deals directly with the person doing the work. |
| 6 | FAQ | Answer objections | Cost, timeline, what the client must provide, ownership, support, requests to see past work |
| 7 | Contact | Convert | WhatsApp button, email address, working hours |
| 8 | Footer | Close | Copyright, privacy notice |

**Draft headline:** Websites, apps and AI automation for Chennai businesses
**Draft supporting line:** Tell me what is slowing your business down. I will build the website, app or automation to fix it.

### Building trust without past work

With no projects on the page, Process, About and FAQ must carry the trust:

- Process states what the client receives at each step.
- About uses a real photo and name.
- FAQ gives direct answers on cost, ownership and support.
- The page must not contain invented client counts, results, logos or reviews.

## 7. Services

All three cards have equal prominence **[Assumed]**.

| Service | Problem it solves | Example work **[Assumed]** |
|---|---|---|
| Website development | Customers cannot find the business or check it online | Business websites, landing pages, redesigns |
| AI automation | Staff repeat the same tasks every day | Enquiry replies, lead follow-up, reminders, moving data between tools |
| App development | Work is tracked on paper or in scattered spreadsheets | Booking, inventory, record-keeping and internal apps |

Each card has its own WhatsApp link with the service already named in the message.

## 8. Functional requirements

| ID | Requirement | Done when |
|---|---|---|
| F1 | WhatsApp buttons open a chat with a pre-filled message | Works on Android, iPhone and desktop, with the correct number and message |
| F2 | Each service card sends a different message | The message names the service the visitor tapped |
| F3 | On mobile, a WhatsApp button stays reachable while scrolling | It never covers text or other buttons |
| F4 | Header links scroll to the right section | The section heading is not hidden behind the header |
| F5 | FAQ answers expand and collapse | Works by touch and keyboard |
| F6 | WhatsApp taps are recorded | Each tap appears in analytics with its button location |

**WhatsApp messages**

- General: Hi Venkatesh, I saw your website and would like to discuss a project for my business.
- Website: Hi Venkatesh, I saw your website and would like to discuss a website for my business.
- AI automation: Hi Venkatesh, I saw your website and would like to discuss AI automation for my business.
- App: Hi Venkatesh, I saw your website and would like to discuss an app for my business.

## 9. Pricing

**[Assumed]** No prices on the page. The FAQ explains that cost depends on scope and that a quote is given before work begins. Starting prices can be added to the service cards later without changing the layout.

## 10. Design

- Clean and professional, with plenty of space and one accent colour **[Assumed]**
- Designed for phones first, then tablet and desktop
- Plain language, with no unexplained technical terms
- A real photo of Venkatesh; simple icons or illustrations for services, with no stock images presented as past work

## 11. Technical requirements

| Area | Decision |
|---|---|
| Domain | venkatesh.me |
| DNS and hosting | Cloudflare DNS and Cloudflare Pages |
| Framework | Astro, static output **[Assumed]** |
| Database / backend | None |
| Second domain | thevenkatesh.net redirects to venkatesh.me **[Assumed]** |
| Analytics | One tool that supports click events, such as GA4 or Microsoft Clarity **[Assumed]** |

**Quality targets**

- Largest Contentful Paint under 2.5 seconds on mobile
- Lighthouse score of 90 or more for performance, accessibility, best practices and SEO (while indexing is off, the SEO score excludes the "page is blocked from indexing" check, which fails on purpose)
- Works from 360 px width upward in current Chrome, Safari, Edge and Firefox
- Readable contrast, full keyboard use and alt text on images

## 12. Local SEO

### Indexing is off for now

The site must not appear in Google or other search engines until Venkatesh decides otherwise. The site is still public: anyone with the link can open it.

- Every response sends the header `X-Robots-Tag: noindex` (on Cloudflare Pages, set in the `_headers` file).
- The page also carries `<meta name="robots" content="noindex">` as a backup.
- `robots.txt` must **not** block crawlers. A blocked crawler never sees the noindex instruction, and the bare URL can still be listed.

**To turn indexing on later:** remove the header and the meta tag, add the sitemap, then set up Google Search Console and submit the sitemap.

### Built now, so it is ready later

- Page title and description naming the three services and Chennai
- "Chennai" used naturally in the headline, About and FAQ
- Structured data for the business, its services and Chennai as the service area
- Open Graph image so the link previews well on WhatsApp (this does not depend on indexing)
- `robots.txt` that allows crawling

### On hold until indexing is turned on

- Sitemap
- Google Search Console setup
- Google Business Profile linked to the site, if eligible (separate task)

## 13. Content needed before launch

- [ ] WhatsApp number **[Needed]**
- [ ] Contact email address **[Needed]**
- [ ] Photo and a 2 to 3 sentence introduction **[Needed]**
- [ ] Working hours and typical timelines **[Needed]**
- [ ] FAQ answers on ownership, support and requests to see past work **[Needed]**
- [ ] Logo or brand colours, if any (optional)

## 14. Build order

1. Collect the content in section 13
2. Build the page with final text
3. Add analytics and SEO
4. Test on real phones, including every WhatsApp link
5. Connect venkatesh.me and launch

## 15. Launch checklist

- [ ] All F1 to F6 checks pass
- [ ] Quality targets in section 11 are met
- [ ] No placeholder text or unconfirmed claims remain
- [ ] HTTPS works on venkatesh.me and www.venkatesh.me
- [ ] Link preview looks right when shared on WhatsApp
- [ ] Indexing is off: the live site sends `X-Robots-Tag: noindex`, the page has the noindex meta tag, and `robots.txt` does not block crawlers

## 16. Defaults that can still change

None of these block the build.

1. Pricing: hidden, quote on request
2. Service emphasis: all three equal
3. Style: clean, with one accent colour
