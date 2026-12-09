# ResumeForge — ATS-Friendly Resume Builder

Complete freemium Resume Builder SaaS demo.

## Features
- Landing page with free vs premium comparison
- 2 free ATS-friendly templates + 10 premium templates
- Live resume editor with structured data
- Download gating (free users redirected to pricing)
- Dashboard with resume history
- Pricing page

## Tech
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS 4

## Run Locally
```bash
npm install
npm run dev
```

Open http://localhost:3000

## Key Flows
1. Browse templates → only free ones are usable
2. Editor → full edit + live preview
3. Download → locked for free users → pricing
4. Dashboard → resume list

This is a fully functional frontend demo. In production, connect Prisma + Stripe + real auth as outlined in the architecture.