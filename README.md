# MauriCreators

**The marketplace connecting Mauritanian brands with digital creators.**

Businesses launch campaigns. Creators discover opportunities and collaborate.

MauriCreators is a frontend-complete SaaS MVP built with Next.js — a dark, premium, Stripe/Linear-inspired product demo running entirely on realistic mock data (no backend required).

## Tech stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** with a custom dark glass design system (emerald accent)
- Mock data in `lib/data.ts` — creators, businesses, campaigns, applications
- Lightweight i18n (`lib/i18n.tsx`) with placeholder **English / Français / العربية** translations and RTL support

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## What's inside

### Marketing site
- **Landing page** — hero, live stats, business logos, how it works, for creators / for businesses, featured campaigns, top creators, success stories, pricing teaser, FAQ, CTA
- **Campaign marketplace** (`/campaigns`) — search + filters (category, platform, location, budget)
- **Campaign details** (`/campaigns/[id]`) — brief, requirements, business info, application modal
- **Creator directory** (`/creators`) and **public creator profiles** (`/creators/[id]`) — stats, platforms, portfolio, rates
- **Pricing** — Free/Pro plans for creators and businesses, priced for Mauritania (MRU)
- About, Contact, Help Center, Privacy Policy, Terms of Service

### Authentication (mock)
- Login and signup with **Creator / Business account type** selection

### Creator dashboard (`/dashboard/creator`)
- Overview: profile completion, applications, collaborations, earnings chart
- Applications with status tabs (pending / accepted / rejected)
- Editable creator profile (bio, categories, socials, portfolio, rates)

### Business dashboard (`/dashboard/business`)
- Overview: active campaigns, applications, selected creators, reach chart
- Campaign management + **create campaign** form (category, platforms, budget, deadline, requirements, images)
- **Application management** — accept / reject / message creators (live status changes)
- Editable business profile

## Structure

```
app/
  (marketing)/   landing, campaigns, creators, pricing, about, contact, help, legal
  (auth)/        login, signup
  dashboard/     creator/ and business/ dashboards
components/      reusable UI (cards, badges, modal, charts, shells, nav)
lib/             mock data, types, i18n, formatting
```

Fully responsive (mobile-first), with smooth animations, loading states, modals, dropdowns, empty states and a shared glass component library.
