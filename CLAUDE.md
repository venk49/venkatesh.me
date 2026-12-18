# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Current state

The repo holds only `PRD.md`. There is no code and no build tooling yet, so there are no build, lint or test commands to record. Update this file once the project is scaffolded. `PRD.md` is the source of truth for scope, content and requirements. Read it before building anything.

## What this is

A single-page, English-only services site for venkatesh.me. It targets Chennai small businesses and sells three services: website development, AI automation and app development. The one goal is WhatsApp button taps.

## Planned stack (from PRD section 11; items marked [Assumed] can change)

- Astro with static output, no backend or database
- Hosted on Cloudflare Pages, with Cloudflare DNS
- thevenkatesh.net redirects to venkatesh.me
- One analytics tool that supports click events (GA4 or Microsoft Clarity)

## Constraints that shape the code

- **No past work on the page.** There is no portfolio, case studies, testimonials, client counts, logos, reviews or invented results. Trust comes from the Process, About and FAQ sections.
- **WhatsApp is the primary call to action**, with email as backup. There is no enquiry form and no booking calendar. Every WhatsApp link opens a chat with a pre-filled message, and the service cards each send a different message naming their service. The exact message strings are in PRD section 8. Keep the number and the messages in one shared place so the buttons cannot drift apart.
- **Every WhatsApp button must fire an analytics event that carries its location** (header, hero, each service card, contact, mobile sticky button).
- **Mobile first, from 360 px wide.** The mobile WhatsApp button stays reachable while scrolling and must not cover text or other buttons. The sticky header must not hide section headings when anchor links scroll.
- **Quality targets:** LCP under 2.5 s on mobile, Lighthouse 90 or more in all four categories, keyboard-usable FAQ accordion, alt text on images.
- **Search indexing is off for now** (PRD section 12). Send `X-Robots-Tag: noindex` on every response via the Cloudflare Pages `_headers` file, and add a noindex meta tag to the page. Do not block crawlers in `robots.txt`, because that hides the noindex instruction. Do not add a sitemap or Search Console verification until Venkatesh turns indexing on. Lighthouse will flag "blocked from indexing". That is expected and not a bug to fix.
- **Local SEO is still built:** Chennai appears naturally in the headline, About and FAQ, with a page title and description, structured data and an Open Graph image.
- **No prices on the page.** The FAQ explains that a quote comes before work begins.

## Content that does not exist yet

PRD section 13 lists items only Venkatesh can supply: WhatsApp number, email, photo and intro, working hours and timelines, and FAQ answers on ownership, support and past-work requests. Use clearly marked placeholders for these. Do not invent values. No placeholder text may remain at launch (PRD section 15).
