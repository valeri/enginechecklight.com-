# ECLight (Next.js)

One Next.js project (App Router):
- **ECLight site**: mobile car diagnostics in Tbilisi, Georgian at `/`, English at `/en`, Russian at `/ru`, plus service pages (`/kompiuteruli-diagnostika`, `/en/car-wont-start`, ...). Page markup and head data: `content/site-pages.json`; routes: `app/(ka)`, `app/(en)`, `app/(ru)` (one root layout per language, so `<html lang>` is right); helpers: `lib/site.js`; styles and script: `public/site.css`, `public/site.js`.
- **AI diagnosis service** (ECLight) at `/ai`: `app/(ai)/ai/page.js` with the app in `public/ai/app.js` and `public/ai/app.css`. The home page has an "AI diagnosis" form that opens `/ai?code=...&text=...&lang=...` and runs the check. Results offer to call or WhatsApp an ECLight technician.
- **API** `/api/*`: `app/api/[...path]/route.js` → `src/app.js` (same code the tests cover). Storage: Netlify Blobs in production, in memory locally (`lib/api-deps.js`; `STORE=memory|blobs` overrides). Extended research runs in the Netlify background function `netlify/functions/research-background.mjs`.
- Old `.html` URLs redirect permanently to the new ones (`next.config.mjs`), which also sets the response headers.

## Run locally
    npm install
    npm run dev        # http://localhost:8888, demo mode, sign-in link shown on screen
    npm test
    npm run build && STORE=memory npm start   # production build locally

## Deploy (Netlify site: fancy-choux-7c5271)
Netlify detects Next.js (`netlify.toml`: build `npm run build`, publish `.next`). Link the Git repository or run `npx netlify-cli deploy --build --prod --site fancy-choux-7c5271`.

## Environment variables (Netlify → Site configuration → Environment variables)
| Name | Value | Needed for |
|---|---|---|
| SITE_URL | https://enginechecklight.com | sign-in links |
| ANTHROPIC_API_KEY | from console.anthropic.com | live AI (without it: demo mode) |
| ANTHROPIC_MODEL | optional, default claude-sonnet-5-5 | model for live code research |
| RESEND_API_KEY | from resend.com | sign-in emails (without it: sign-in hidden) |
| EMAIL_FROM | ECLight <login@enginechecklight.com> | sender (domain verified in Resend) |
| PRO_EMAILS | comma-separated emails | testers: search without spending credits |
| FREE_CREDITS | 3 | sign-up gift per new account (max 2 gifts per IP per day) |
| DAILY_SPEND_LIMIT_USD | 20 | our AI spend cap per day; paid searches pause past it |
| USD_RATE / PAYMENT_FEE | 2.75 / 0.035 | GEL per USD and the payment fee, for the no-loss price floor |

## Credits
1 credit = 1 answer (quick search, plus the extended search of the same code within 24 h). Code breakdown and recalls are free. Packs and prices: `src/packs.js`. A pack can be bought only if its price per credit keeps 50% margin in the worst case (`minPricePerCredit`, currently ≈ 3.42 ₾ per credit). Payments (Payze): `src/payments.js`, not connected yet.

## API
GET /api/me · POST /api/auth/start · GET /api/auth/verify · POST /api/auth/logout · POST /api/diagnose · POST /api/check (code + live web research, see docs/real-search.md) · POST /api/credits/checkout · POST /api/scan-code (Pro) · GET /api/history · POST /api/waitlist · GET /api/codes/:code
