# Eco-Tradeoff

Environmental decisions, made practical. Eco-Tradeoff matches real budgets, timelines, space and upkeep capacity to proven ecological interventions, aligned with India's national eco missions and the UN SDGs.

Live: https://eco-tradeoff.vercel.app

## What's inside

- **3D hero island** (Three.js): a floating campus that the ambition slider builds live: bins, rainwater tanks, a native grove, rooftop solar, and a recharge pond with monsoon rain.
- **Decision assistant**: an instant recommendation engine that re-ranks interventions as you change budget, timeline, upkeep, space, setting and mission focus.
- **15-bundle optimiser**: every combination of four campus water interventions, tested against your limits, shown in 3D (cost × upkeep × water saved) with sliding constraint walls and the Pareto frontier.
- **AI expert** (`/api/ai`, Gemini): AI-researched shortlists and Q&A. Needs `GEMINI_API_KEY` set in the Vercel project.

## Run locally

No build step. Serve the folder with any static server:

```
python -m http.server 5178
```

The AI endpoint only runs on Vercel (`vercel dev` locally).

## Team

- Bhavik ([@bhavik014](https://github.com/bhavik014))
- Nishesh Singh ([@singhnishesh7a1-netizen](https://github.com/singhnishesh7a1-netizen))
- Slokesh ([@slokeshtech](https://github.com/slokeshtech))
