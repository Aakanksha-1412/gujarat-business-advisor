# Gujarat Business Advisor

A hackathon prototype for problem statement P11. It helps first-time village entrepreneurs in Gujarat check a business idea and plan a loan, in English, Gujarati and Hindi.

**Live site:** https://gujarat-business-advisor.vercel.app

## What it does

- Takes a village, a business and the user's own money.
- Calculates project cost, loan, EMI, moratorium and quarterly payments with fixed P11 rules (no AI).
- Creates a six-part study: market reach, opportunities, SWOT, threats, competitors and pricing.
- Answers questions about the report with Gemini.

## What to know

- Village populations are from Census 2011. The 5 km and 10 km figures are estimates from taluka density.
- Price ranges, local industries, purchasing power and cost shares are planning assumptions. Confirm them locally.
- The score uses this prototype's own weights. It is not a bank or credit score.

## Run locally

You need Node.js.

1. `npm install`
2. Copy `.env.example` to `.env` and add your `GEMINI_API_KEY`. Without a key, the app still gives the calculated report.
3. `npm run dev`, then open http://localhost:3000

## Data sources

[census2011.co.in](https://www.census2011.co.in) (village populations), [villageinfo.in](https://villageinfo.in) (taluka totals), [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) (mapped shops)
