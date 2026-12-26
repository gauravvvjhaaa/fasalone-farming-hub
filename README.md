# FasalOne Farming Hub

Build an app that # FasalOne – Continue Existing Project Development

Act as a senior full-stack developer, UI/UX designer, and agricultural technology product engineer.

I have uploaded the ZIP file of my existing project, **FasalOne**. This is an already-developed application, not a request to create a new project from scratch.

Your first responsibility is to inspect, understand, and continue developing the existing codebase.

## 1. Project identity

**Product:** FasalOne  
**Tagline:** One Platform. Better Farming Decisions.  
**Target market:** Haryana, India (with future expansion across India).  
**Target users:** Farmers, FPOs (Farmer Producer Organisations), cooperatives, and agricultural institutions.

FasalOne is a Haryana-first, Hindi-first agricultural information and decision-support platform that brings essential farming information into one place.

## 2. Mandatory first step: Audit the uploaded project

Before modifying anything:

1. Extract and inspect the entire uploaded project.
2. Identify the frontend framework, backend architecture, dependencies, routes, components, database configuration, APIs, and environment variables.
3. Understand the existing design system, theme, navigation, and responsive layout.
4. Identify which features are already implemented, partially implemented, or missing.
5. Check for existing bugs, broken routes, mock data, placeholder content, and incomplete integrations.
6. Preserve all working functionality and existing project structure wherever possible.

Do not replace the project with a new template.

Do not unnecessarily rewrite working components or change the technology stack.

After the audit, provide a concise summary of the current project state and a prioritised development plan.

## 3. Existing product modules

Continue developing the following modules while preserving their existing implementations.

### A. Home Dashboard
- Clear overview of important farming information.
- Quick access to all major features.
- Haryana-specific agricultural information.
- Mobile-first interface.

### B. Nearby Mandi Finder
- Help farmers discover nearby agricultural mandis.
- Display mandi names, locations, and available market information.
- Support location-based discovery where technically feasible.
- Clearly distinguish live data from sample or demonstration data.

### C. Mandi Price Comparison
- Compare crop prices across available mandis.
- Support crops such as wheat, paddy, and mustard.
- Display minimum, maximum, and modal prices wherever available.
- Show the data source and last-updated timestamp.
- Plan integrations with AGMARKNET and data.gov.in.
- Never present hardcoded sample prices as live market prices.

### D. MSP Information
- Provide Minimum Support Price information.
- Organise information by crop and agricultural season.
- Use verified government information.
- Display the applicable year/season and official source.

### E. Weather and Alerts
- District-level weather information for all 22 Haryana districts.
- Weather forecasts and relevant agricultural alerts.
- Hindi and English language support.
- Text-to-speech functionality where already implemented.
- Clearly indicate forecast periods and data timestamps.

### F. Crop Doctor
- Allow farmers to upload crop images.
- Provide AI-assisted preliminary crop issue identification.
- Give understandable recommendations in Hindi and English.
- Include appropriate limitations and warnings.
- Do not present AI-generated suggestions as guaranteed diagnoses.
- Include escalation to agricultural experts or the Kisan Call Centre.

### G. Government Schemes
- Provide information about central and Haryana government agricultural schemes.
- Explain eligibility, benefits, required documents, and application procedures.
- Link to official government portals.
- Clearly identify information that has not yet been verified.

## 4. Design and user experience

Maintain the existing FasalOne identity.

The application should feel like a professional, trustworthy agricultural technology product, not a generic AI-generated dashboard.

Priorities:
- Mobile-first responsive design.
- Simple navigation suitable for farmers.
- Hindi-first experience with English language support.
- Consistent typography, spacing, colours, and components.
- Readable text and accessible controls.
- Low-bandwidth-friendly pages.
- Clear loading, empty, and error states.
- Avoid unnecessary animations, excessive gradients, and decorative elements.

Do not change the existing visual identity without a strong reason.

## 5. Technical and data integrity requirements

- Reuse existing API integrations and backend functionality.
- Do not expose API keys or secrets in frontend code.
- Use environment variables for sensitive credentials.
- Implement sensible error handling and loading states.
- Avoid unnecessary API calls.
- Use caching where appropriate.
- Keep external data sources clearly identified.
- Never fabricate live mandi prices, weather information, government schemes, or AI accuracy.
- If an API is unavailable, show a clear fallback message instead of fabricated live information.

Potential official data sources to evaluate:
- AGMARKNET and data.gov.in for mandi information.
- IMD for official weather information.
- CACP and official government notifications for MSP.
- Haryana government and central government portals for schemes.

Verify API availability, access requirements, licensing, and technical feasibility before integrating them.

## 6. Development workflow

Work incrementally.

**Phase 1 – Understand:** Audit the ZIP and report the current implementation.

**Phase 2 – Stabilise:** Fix broken functionality, dependencies, routing, responsiveness, and existing bugs.

**Phase 3 – Complete:** Improve incomplete modules without removing working features.

**Phase 4 – Integrate:** Implement reliable official data integrations wherever feasible.

**Phase 5 – Validate:** Test the major user journeys, mobile layout, API error handling, and language switching.

After each phase, summarise:
- What was changed.
- What is working.
- What remains incomplete.
- Any configuration or API credentials required.

## 7. Important instructions

1. Do not start from scratch.
2. Do not delete existing features simply to simplify the project.
3. Do not replace real implementations with mock data.
4. Do not claim an integration is complete until it has been tested.
5. Do not introduce unnecessary dependencies.
6. Maintain clean, reusable, production-oriented code.
7. Prioritise correctness, reliability, and usability over adding more features.
8. Preserve the existing project branding and FasalOne identity.

**Start by auditing the uploaded ZIP. Do not immediately make large changes. First understand what has already been built, identify the gaps, and then continue development from the existing state.**

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/3c376204-683e-4719-a1ce-362913afe7df).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
