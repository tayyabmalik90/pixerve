# Build Prompt: One-Page Sales Landing Page for Beauty Parlor & Female Salon Website Development

## 1. ROLE & GOAL
You are a senior conversion-focused UI/UX designer and Next.js engineer. Build a **single-page, mobile-first sales landing page** that sells ONE fixed-price website development package to **beauty parlors and female-only salons**. Visitors arrive from **Meta (Facebook/Instagram) ads**, so the page must convert cold, scrolling, mostly-mobile traffic into two actions:
1. **Primary CTA:** fill the "Tell us what you need" form, then book a free call.
2. **Secondary CTA:** WhatsApp chat.

Everything on the page exists to push the visitor toward that one action. No navigation to other pages, no blog, no distractions.

## 2. CONFIG (keep in one `config.ts`, never hardcode in components)
- BRAND_NAME: Pixerve
- PRICE: [SET ME, e.g. "PKR 49,000" / "$499"] (one price only, one package)
- PRICE_NOTE: "One-time payment. No hidden fees."
- DELIVERY_TIME: 7 working days
- WHATSAPP_NUMBER: [SET ME, international format]
- CALENDLY_URL: https://calendly.com/teyyabhanif/30min
- CONTACT_EMAIL / LEAD_NOTIFY_EMAIL: teyyabhanif@gmail.com
- META_PIXEL_ID: [SET ME]
- CURRENCY / LOCALE: [SET ME]

## 3. TECH STACK
- Next.js (App Router) + TypeScript + Tailwind CSS
- Framer Motion for subtle scroll/entrance animation (respect `prefers-reduced-motion`)
- `next/font` (elegant serif headings + clean sans body), `next/image` for all images
- Form: Next.js Route Handler `/api/lead` with zod validation, honeypot field, rate limiting. Send lead by email (Resend) and optionally POST to a webhook (Google Sheets / Make / Zapier) from env.
- Calendly inline embed, lazy-loaded.
- Deploy to **Vercel**. Provide `.env.example` with every env var.
- Targets: Lighthouse mobile Performance 90+, Accessibility 95+, SEO 100, LCP under 2.5s on 4G.

## 4. DESIGN DIRECTION
- Audience: women salon owners, 25-50, on Instagram/Facebook on their phones. Feel: **luxurious, soft, trustworthy, feminine, modern**. Not corporate or techy.
- Palette: blush/rose, champagne-gold accent, deep plum or charcoal text, off-white background. CTA button is the highest-contrast element.
- Typography: display serif for headlines, readable sans for body (16px+ on mobile).
- Imagery: premium salon visuals (tasteful placeholders with `TODO` alt text), plus **finished salon website mockups in phone/laptop frames**.
- Motion: gentle fade-up on scroll, floating phone mockups in hero, animated counters, smooth accordion. Nothing that hurts speed.
- Mobile-first (design at 390px first). Buttons min 48px tall. **Sticky bottom CTA bar on mobile** ("Book Free Call" + WhatsApp icon) after the hero.
- Generous whitespace, one idea per section, short sentences.

## 5. PAGE STRUCTURE (exact order)
1. **Slim top bar**: logo left, "Book Free Call" button right. No menu.
2. **Hero**: outcome-driven headline (e.g. "Get a Beautiful Website That Fills Your Salon's Appointment Book"); one-line subheadline (complete website for beauty parlors and female salons, ready in DELIVERY_TIME, one flat price); price badge; primary CTA (scrolls to form) + WhatsApp button; microcopy "Free 30-min call · No obligation · Ladies-only salons welcome"; phone mockup visual.
3. **Problem** ("Sound familiar?"): clients only find you via Instagram DMs, no online booking, looks less professional than competitors, losing customers to salons with a website. Then pivot to the solution.
4. **What you get** (the single package), editable list in config:
   - Custom mobile-friendly website for your salon
   - Services and price menu
   - Photo gallery / before-after showcase
   - Online booking or "Book on WhatsApp" button
   - Google Maps location and opening hours
   - Instagram feed and social links
   - Customer reviews section
   - Contact form and click-to-call
   - Basic SEO ("salon near me" ready)
   - Hosting setup and free SSL
   - 30 days free support after launch
5. **Pricing card**: one centered card, one price, "Everything above, nothing extra to pay", honest "Not included" note (domain/hosting renewals, paid ads), primary CTA, revisions note. **No multiple tiers.**
6. **How it works** (4 steps): tell us about your salon, free 30-min call, we build in DELIVERY_TIME, you launch and get bookings.
7. **Sample designs**: 3 salon website mockups in a swipeable carousel (placeholders).
8. **Why choose us**: understands women-only salon privacy and comfort (no client photos without permission), fast turnaround, mobile-first, flat price, direct contact with the designer.
9. **Testimonials**: component ready, behind `ENABLE_TESTIMONIALS=false`. **Do not invent fake reviews or statistics.**
10. **FAQ** (accordion, 8 items): timeline, what I need to provide, online booking, who owns the site, domain/hosting, can I edit prices/photos, home-based parlors, changes after launch.
11. **Lead form + booking** (id="get-started"), heading "Tell us what your salon needs", subtext "Takes 60 seconds. Then pick a time for your free call."
    - **Two-step form** with progress indicator.
    - Step 1: Full name*, WhatsApp number* (with country code), Salon name*, City*, Email (optional).
    - Step 2: Already have a website? (Yes/No), Instagram/Facebook link (optional), What do you need most? (chips: Online booking, Show services and prices, Photo gallery, Google Maps/location, Get more customers, Other), Preferred style (Luxury / Minimal / Colorful / Not sure), Anything else? (textarea), Best time to call (Morning/Afternoon/Evening).
    - Consent checkbox with privacy policy link.
    - On success: thank-you state and **immediately reveal the Calendly embed** prefilled with name/email and UTM params; WhatsApp fallback link.
    - Inline validation, loading state, no reload, mobile-friendly inputs (`inputMode="tel"`, proper `autocomplete`).
12. **Final CTA band**: repeat headline, price, button.
13. **Footer**: brand, email, WhatsApp, Privacy Policy and Terms (modal or anchored), copyright.

## 6. COPY RULES
- Plain, warm, confident English; speak to "you" and "your salon". Benefits over features ("Clients book at midnight while you sleep").
- Every section leads to a CTA.
- **No false claims**: no invented numbers, awards, client counts or guaranteed results. Meta rejects misleading pages.

## 7. META ADS TRACKING & COMPLIANCE
- **Meta Pixel** via `next/script`: `PageView`, `ViewContent` (pricing in view), `Lead` on form submit, custom `ScheduleCall` on Calendly's `calendly.event_scheduled` message.
- **Conversions API** server-side from `/api/lead` for `Lead`, with event_id dedup, SHA-256 hashed email/phone. Env: `META_PIXEL_ID`, `META_CAPI_TOKEN`.
- Capture utm_source/medium/campaign/content/term, fbclid and referrer into hidden fields; include in lead email/webhook.
- Simple non-blocking cookie consent banner gating the Pixel.
- Working Privacy Policy and Terms, visible contact email, page content matching the ad promise.
- Must work in the Facebook/Instagram in-app browser: light JS, form, Calendly and WhatsApp links tested there.

## 8. SEO & ACCESSIBILITY
- Metadata, Open Graph/Twitter image, canonical, sitemap, robots, favicon.
- Single `<h1>`, semantic landmarks, visible focus, labelled inputs, AA contrast, alt text, keyboard-operable accordion/carousel.
- JSON-LD `Organization` and `Service`/`Offer` with the single price.
- Lazy-load images, `font-display: swap`, no layout shift.

## 9. STRUCTURE
```
/app  layout.tsx, page.tsx, globals.css, /api/lead/route.ts
/components  Hero, Problem, Package, PricingCard, Steps, Portfolio, WhyUs,
             Testimonials, Faq, LeadForm, CalendlyEmbed, FinalCta,
             StickyMobileCta, Footer, ConsentBanner
/lib  config.ts, validation.ts, tracking.ts, utm.ts
/public  .env.example  README.md
```

## 10. DELIVERABLES
1. Working code in this folder; `npm run build` passes with no errors.
2. README: setup, env vars, how to change price/copy/images, connect Resend and Meta CAPI, swap Calendly link.
3. Vercel deployment checklist (import repo, env vars, domain, test form and Pixel with Meta Pixel Helper and Events Manager Test Events).
4. List of every `TODO` placeholder I must replace.

## 11. WORKING RULES
- Scaffold first and show hero + form for look approval, then build the rest.
- Minimal dependencies; no CMS or database. Leads go to email/webhook only.
- Only ask me if truly blocked; otherwise choose sensibly and note it in the README.
