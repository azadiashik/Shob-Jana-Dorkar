# FinPulse BD
*Understand Money. Decode Markets. Make Smarter Decisions.*

## 1. Architecture
```
Browser (Next.js, Vercel) ──HTTPS──> FastAPI (Render) ──> Supabase Postgres
                                        │  ├─ adapters: coingecko, alphavantage, fred, frankfurter, gdelt, bb_csv
                                        │  ├─ cache (TTL by data frequency) + rate limiter + retry/backoff
                                        │  ├─ scheduler (APScheduler / Render cron) -> api_sync_logs
                                        │  └─ /ai/ask -> retrieval from DB -> Claude API (optional)
```
Rules: the frontend never calls providers or holds keys; it reads only from FastAPI. Every value carries source, observed_at and status (live / delayed / eod / latest_available / demo / unavailable).

## 2. Folder structure
```
frontend/  app/ (layout, page, [section]) · components/ (Sidebar, Topbar, Dashboard) · lib/demo.ts
backend/   app/ main.py · config.py · adapters/ · routers/ · services/ (cache, scheduler, ai)
docs/      schema.sql
```

## 3. API integration plan
| Data | Provider | Free-tier note | Refresh |
|---|---|---|---|
| Crypto (BTC, ETH, BNB) | CoinGecko | rate-limited | 5 min |
| FX (USD/BDT, EUR/USD…) | Frankfurter (ECB reference) | no key; BDT coverage must be verified | daily |
| US yields, macro | FRED | free key | daily |
| Indices, commodities, stocks | Alpha Vantage | ~25 req/day, so batch and cache hard | EOD |
| News | GDELT + permitted RSS | no key | 15 min |
| BD macro (inflation, reserves, remittance, NPL…) | Bangladesh Bank / BBS / EPB | no official API assumed → manually verified CSV adapter | on publication |
| DSE (DSEX, DS30, gainers) | DSE official | no clear API/terms → treated as unavailable until licensed or CSV-fed | — |

## 4. Phase 1 (this delivery)
Shell, sidebar, topbar, responsive dashboard, DEMO-labelled instrument table with sparklines, empty states for unbuilt sections, schema. Backend is scaffolded in Phase 2.

## Run
```
cd frontend && npm install && npm run dev   # http://localhost:3000
```
No API keys needed in Phase 1. Needed from Phase 2: ALPHAVANTAGE_API_KEY, FRED_API_KEY, SUPABASE_URL/SERVICE_KEY, ANTHROPIC_API_KEY (CoinGecko, Frankfurter, GDELT need none).

## Limitations
All numbers in Phase 1 are placeholder DEMO values. Nothing is live. Not investment advice.
