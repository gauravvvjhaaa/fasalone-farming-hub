# FasalOne
Hindi-first farming information frontend for Haryana, built with React 19, TypeScript, TanStack Start, Vite and Tailwind v4. The fixed Lovable runtime is retained; the separate Python FastAPI backend is not implemented here.

## Development
```sh
bun install
bun run dev
bun run test
```
Copy `.env.example` to `.env` and set `VITE_API_BASE_URL` to the HTTPS origin of your FastAPI service. The service must allow this app's origin through CORS. No provider credentials belong in browser environment variables.

## Structure
- `src/routes`: distinct pages and route-level metadata/preloading
- `src/screens`: Home, Mandi/comparison, MSP, schemes/details, weather/alerts/rainfall, Crop Doctor, settings/sources
- `src/components/fasalone`: shared shell, district picker, source footer and states
- `src/i18n`: Hindi/English text
- `src/features`: preferences, Query definitions, comparison/freshness settings
- `src/services/api`: typed client, domain services and separated demo fixtures
- `src/types`: API envelope and records
- `src/test`: routing and agricultural rule tests

## Completed frontend flows
Working navigation, bilingual display, district selection, remembered device preferences, mandi search/crop filter/sorting, selection of 2–4 markets and comparison, market detail dialog, official scheme directory/search/details, MSP selectors, district weather views, photo selection/camera/preview/removal, safe unavailable analysis result, source transparency and offline indicator.

## Demo and unavailable data
Mandi prices and weather are invented illustrative fixtures dated November 2026, always labelled Demo Data, never official or live. Mandi fixtures are only available for Karnal; other districts show no results. Scheme links form an unverified official portal directory: no benefits or eligibility are fabricated. MSP values and warnings are unavailable rather than invented. Crop Doctor has no model connected and produces no diagnosis. No uploaded image is stored by the demo.

## FastAPI contract
All calls use `/api/v1` and the envelope `{ success, data, meta: { source, source_date, fetched_at, stale, unit, demo? }, error: { code, message, request_id } | null }`. Domain interfaces are in `src/types/api.ts`.
Services prepare health, districts, mandis/prices/compare, MSP, schemes/detail, current weather/forecast/rainfall/alerts, crop analyze/result, device registration, preferences and feedback. Crop analysis sends multipart `crop` and `image`.
The approved final draft uses synchronous analysis and omits accounts. Basic browsing has no login. Display preferences are local to the device, not backend records. Notifications and feedback submission explicitly remain disconnected.

## Integration and remaining work
Provide the external FastAPI URL; validate API schemas and Hindi fields against actual responses. Implement Agmarknet stored-data refresh and coverage checks, curated/second-person-verified MSP values and 10–15 schemes, weather provider licensing, official IMD access, photo signature validation and expert-reviewed crop model safeguards. The current directory has six portal entries, not the final verified scheme catalogue. District list is a static selection list pending backend source validation. Replit hosting, database/migrations, CI for Python, installable PWA, onboarding, offline caching, funding deck and video are not implemented. No public-readiness or diagnostic accuracy claim is made. Hindi safety copy needs farmer/expert review.
