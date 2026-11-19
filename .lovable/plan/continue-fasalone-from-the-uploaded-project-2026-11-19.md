# Continue FasalOne from the uploaded project

## Goal
Bring the audited FasalOne application into the existing Lovable workspace, preserve its product identity and working flows, and stabilize confirmed issues without inventing live agricultural data.

## Steps
1. **Import the existing app, not a replacement.** Bring in the uploaded routes, screens, services, translations, shared FasalOne components, assets, styles, docs, and tests. Preserve the workspace's pinned TanStack runtime, server bootstrap, and generated-file conventions. Merge the FasalOne root shell into the existing root route and keep FasalOne at `/`.
2. **Stabilize the existing flows.** Address confirmed district-loader/cache mismatches, weather forecast query usage, inaccurate “nearest” sorting when distance is absent, null-price and filtered-market comparison behavior, and displayed mandi freshness. Keep demo data explicitly labeled and reference data clearly distinguished from verified sources. Correct documentation where it disagrees with the shipped fixtures.
3. **Validate the preview.** Run focused existing and added rule tests; inspect the home, mandi/comparison, MSP, schemes, weather, and crop-photo journeys; check desktop and narrow-phone layouts and recoverable unavailable-data states. Record anything blocked by the absent service.
4. **Connect real data only when available.** Keep the existing FastAPI contract. Do not fabricate live prices, weather, verified scheme details, or crop diagnoses. A real-feed verification pass requires the external HTTPS service URL, compatible responses/CORS, and provider/model access where applicable.

## Technical details
- The archive contains a React 19, TypeScript, TanStack Start, TanStack Router, React Query, Tailwind 4 frontend; it has no database schema, record export, or backend source.
- Preserve the separate FastAPI boundary and the existing `VITE_API_BASE_URL` configuration name. Do not put provider credentials in browser code or change pinned TanStack versions.
- Archive audit found existing fixtures and reference seeds, but no tested live provider connection. Sample market/weather fixtures and unverified scheme entries must remain visibly non-live; MSP reference values must not be presented as independently verified without confirming their official source.
- No backend URL or provider credentials were included, so operational live-data verification remains pending those external details.
