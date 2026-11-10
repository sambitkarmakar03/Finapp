# Volatility Analyzer frontend (Next.js 14)
...
-> uses the FastAPI backend (login demo@volatilityanalyzer.com / pwd: analyzer2026)

Run from this folder:

    npm install
    npm run dev          # http://localhost:3000

`.env.local`
- `NEXT_PUBLIC_USE_MOCK=false` + `NEXT_PUBLIC_API_URL=http://localhost:8000` -> uses the FastAPI backend (login demo@volascope.com / volascope2026)
- `NEXT_PUBLIC_USE_MOCK=true` -> no backend needed; any email/password signs in

Restart `npm run dev` after editing `.env.local`.
