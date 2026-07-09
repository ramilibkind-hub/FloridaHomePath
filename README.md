# Florida Home Path

Seller lead-generation MVP for a Florida home-buying/acquisition company.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS

## Features

- Home, Sell Fast, Inherited, As-Is, Contact, and Privacy pages
- Above-the-fold lead form with validation
- Lead submissions saved to `data/leads.json`
- SEO metadata per page + LocalBusiness JSON-LD schema
- Compliance-friendly copy (not a brokerage/Realtor/law firm; no sale/price guarantees)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Lead storage

Form posts to `POST /api/leads` and appends records to `data/leads.json` (gitignored).

Optional env placeholder for future email delivery:

```bash
LEAD_NOTIFY_EMAIL=hello@floridahomepath.com
```

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```
