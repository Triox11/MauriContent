# MauriContent

A two-sided marketplace that connects businesses with content creators in
Mauritania, with an **escrow system** so neither side gets scammed.

> A business posts a paid campaign and funds it upfront. Creators apply. The
> business picks creators, reviews their videos, and the money is released from
> escrow only when the work is done — or automatically after 72 hours so
> creators can't be left unpaid.

Built with **Next.js (App Router)**, **React**, and **Tailwind CSS**.
Mobile-first, plain language — built for people who do business on WhatsApp and
Bankily.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

Production build: `npm run build && npm start`.

### Seeded admin account

A platform admin is created automatically on first run:

- **Email:** `admin@mauricontent.mr`
- **Password:** `admin1234`

Sign up your own **business** and **creator** accounts from the UI.

## Roles

- **Business** — posts and funds campaigns, reviews applicants and videos,
  releases payment.
- **Creator** — browses campaigns, applies, submits videos, gets paid.
- **Admin** — sees all campaigns/escrow, resolves disputes, and triggers real
  money payouts (Bankily) from the payout queue.

## The state machines (the app is built around these)

**Campaign:** `draft → funded → in_progress → completed / cancelled`

**Application (per creator, per campaign):**
`applied → accepted / rejected`, then for accepted:
`draft_submitted → revision_requested (max 2) → approved → posted → paid`

## The money rules

- Campaign total = `(payPerCreator × numCreators) + platformFee`. The fee
  (default **10%**, configurable per campaign) is added **on top** so creators
  always receive their full promised pay. (`lib/money.ts`)
- The business pays the full total before the campaign goes live; funds are
  held in an `Escrow` record per campaign. (`fundCampaign` in `lib/actions.ts`)
- Money is released to a creator only when their application reaches `posted`
  **and** the business confirms — **or automatically 72h after `posted`** if
  the business does nothing. (`releaseEscrowForApplication`,
  `processAutoReleases` in `lib/service.ts`)
- Revisions are capped at **2**. After that the application is flagged for
  admin review.
- Cancelling a campaign before any creator is accepted refunds the business in
  full.
- **Real money is never auto-disbursed.** Releasing escrow creates a `Payout`
  with status `pending`; the admin pays via Bankily and marks it `paid`.

## Project layout

```
app/
  page.tsx                       landing
  login/  signup/                auth (choose role)
  business/                      dashboard, new campaign, campaign detail
  creator/                       browse, profile, my work
  admin/                         escrow, disputes, payout queue
lib/
  types.ts                       domain types (the data models)
  db.ts                          tiny JSON-file datastore (swap for a real DB)
  money.ts                       campaign costing + 72h timer math
  service.ts                     escrow release + auto-release engine
  actions.ts                     all server actions (state transitions)
  queries.ts                     read-side helpers for pages
  auth.ts / password.ts          cookie session + scrypt hashing
  labels.ts                      plain-language status labels + badge styles
components/                      Nav, badges, action buttons, messaging, cards
```

### Data models

`User`, `CreatorProfile`, `Campaign`, `Application`, `Deliverable`, `Message`,
`Escrow`, `Payout` — see `lib/types.ts`.

## Payments

- **Collection from businesses:** Bankily merchant flow. For the MVP this is a
  manual confirm (the business pays the merchant number, then clicks "I've
  paid" to fund escrow).
- **Payouts to creators:** manual at launch. The system builds the pending
  payout queue; the admin pays by hand and marks each one paid.

## Intentionally left out for the MVP (with hooks noted in code)

- **Automated payouts** — `markPayoutPaid` in `lib/actions.ts` is where a real
  Bankily payout integration plugs in.
- **TikTok metric verification** — `CreatorProfile.verified` stays `false`;
  `saveCreatorProfile` in `lib/actions.ts` is where a verification API flips it.
- **Background auto-release worker** — `processAutoReleases` currently runs
  lazily on dashboard loads; move it to a cron job (e.g. Vercel Cron) for
  production. Hook noted in `lib/service.ts`.
- **Ratings/reviews** and **notifications beyond in-app**.
- **Real database** — everything goes through the helpers in `lib/db.ts`; swap
  that one module for Postgres/Prisma before launch.

## Notes

The MVP uses a single JSON file (`data/db.json`, git-ignored) as its datastore
so the whole flow runs with no external services. It is not built for real
concurrency or scale — replace `lib/db.ts` with a real database before launch.
