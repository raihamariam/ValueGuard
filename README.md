# NovaCorp ValueGuard

**Live deployment:** [novacorp-valueguard.vercel.app](https://novacorp-valueguard.vercel.app)

> "Experience the recommendation before NovaCorp implements it."

A cinematic, judge-facing prototype built for the Accenture × SUBAA NovaCorp People Analytics Challenge. It puts the viewer 90 days into NovaCorp's future, operating the ValueGuard program from three perspectives — employee, CHRO, and CFO — and ends on the governed decision gate where a `SCALE` click is deliberately blocked until real outcome evidence exists.

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lucide icons

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## Deploy

```bash
npx vercel --yes --name novacorp-valueguard        # preview
npx vercel --prod --yes --name novacorp-valueguard  # production
```

## Presenter controls

Hover the icon in the bottom-right corner (or press `P`) to reveal navigation. Keyboard shortcuts:

| Key | Action |
| --- | --- |
| `→` / `←` | Step through the rehearsed sequence |
| `R` | Restart from the landing screen |
| `1`–`6` | Jump to Employee / CHRO / CFO / Decision Gate / Agency / Month 6 |

## Data discipline

All numbers in `data/` are tagged by provenance and rendered with a matching badge — never mixed:

- `historicalEvidence.ts` — validated findings from the NovaCorp analysis
- `scenarios.ts` — validated financial scenarios ("scenario, not forecast")
- `illustrativeDemo.ts` — fabricated pilot-operations numbers for the Day-90 narrative, always labelled "Illustrative"
