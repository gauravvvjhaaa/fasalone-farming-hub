# PROJECT: FASALONE — AI-POWERED AGRICULTURE PLATFORM

Act as a senior product designer, UX architect, frontend engineer, and technical lead. Your task is to build **FasalOne**, a production-quality, mobile-first agricultural information and decision-support platform designed primarily for farmers in Haryana, India.

I am providing you with a technical project specification document. Treat that document as the primary source of truth for the product scope, architecture, features, data requirements, and technical decisions.

Read and understand the entire document before starting development.

Do not randomly introduce features, change the product direction, or make architectural decisions that conflict with the specification.

---

# 1. PRODUCT VISION

FasalOne is an AI-powered digital farming companion that brings important agricultural information into one simple application.

Our target users are rural farmers in Haryana. Many users may have:
- Limited technical knowledge.
- Budget Android smartphones.
- Slow or inconsistent internet connections.
- A preference for Hindi over English.
- Limited experience using complex applications.

Therefore, the application must be exceptionally simple, accessible, lightweight, and easy to navigate.

Our design philosophy:

**Advanced technology. Simple experience. Better farming decisions.**

The application must not look like a complicated corporate dashboard, financial trading application, or generic AI chatbot.

It should feel like a trustworthy digital companion for farmers.

# 2. TECHNOLOGY AND IMPLEMENTATION RULES

Build the frontend using:

- React
- TypeScript
- Vite
- Tailwind CSS
- A consistent reusable component system
- Lucide icons or another consistent lightweight icon library

Use clean, modular, maintainable code.

Important architecture rules:

1. Build the frontend as a mobile-first responsive web application/PWA.
2. Keep the frontend independent of any particular backend provider.
3. Prepare a central API service layer for connecting to our future Python FastAPI backend.
4. Do not expose API keys or credentials in frontend code.
5. Do not introduce Supabase, Firebase database, or another backend as a replacement for the documented FastAPI + PostgreSQL architecture.
6. Do not create unnecessary authentication systems.
7. Do not hardcode sample information as if it were live government or market data.
8. Use clearly labelled mock data only when backend integration is unavailable.
9. Keep API base URLs configurable through environment variables.
10. Do not implement fake functionality behind buttons. Every interactive element should work or clearly indicate that the feature is not yet connected.

The future backend will use Python, FastAPI, Pydantic and PostgreSQL. Follow the API structure described in the attached specification.

# 3. DESIGN SYSTEM

Use a modern, clean, agriculture-inspired Material Design 3 approach with minimalist flat UI.

Avoid:
- Skeuomorphism.
- Heavy glassmorphism.
- Excessive gradients.
- Excessive animations.
- Low-contrast neumorphism.
- Cluttered dashboards.
- Unnecessary illustrations.
- Oversized decorative photographs.
- Too many cards on one screen.

## Colour palette

Use these colours consistently:

- Primary green: #1B5E20
- Secondary green: #66BB6A
- Background: #F7F8F2
- Surface: #FFFFFF
- Primary text: #202520
- Warning: #F9A825
- Danger: #D32F2F

Use green for primary actions, selected navigation and positive states.

Use amber and red only for meaningful warnings.

## Typography

Use a highly readable font that supports Hindi and English properly.

Recommended:
- Noto Sans Devanagari for Hindi.
- Inter for English.

Use readable font sizes, comfortable line spacing and clear visual hierarchy.

## Components

Create reusable components for:
- Primary and secondary buttons.
- Search bars.
- Navigation bars.
- Information cards.
- Weather cards.
- Warning banners.
- Data tables.
- Empty states.
- Loading states.
- Error states.
- Offline indicators.
- Source and last-updated labels.
- Form fields and dropdowns.

Buttons and touch targets must be sufficiently large for smartphone users.

# 4. APPLICATION STRUCTURE

Build the following main screens.

## SCREEN 1: HOME DASHBOARD

This is the most important screen.

It should immediately communicate useful information without overwhelming the user.

Include:

A. Header
- FasalOne logo and name.
- Selected district/location.
- Notification icon.
- Language selector.

B. Weather summary
- Current temperature.
- Weather condition.
- Selected district.
- Short weather summary.
- Link to detailed weather screen.

C. Weather alert banner
- Show an important active warning if available.
- Use appropriate severity colour.
- Include a clear "View Details" action.
- Hide the banner when there is no active alert.

D. Main feature shortcuts

Display the following in a simple, attractive grid:

1. AI Crop Doctor
2. Nearby Mandi
3. Mandi Price Comparison
4. Government Schemes
5. MSP Information
6. Weather Forecast

E. Additional information
- Latest mandi price update.
- Important government scheme.
- Rainfall forecast summary.

F. Bottom navigation

Use five navigation destinations:

- Home
- Mandi
- Crop Doctor
- Schemes
- Profile

The dashboard should be clean and easy to understand.

Do not place every possible data point on the home screen.

## SCREEN 2: AI CROP DOCTOR

This is one of our most important features.

Create a simple interface where a farmer can:

1. Select a crop.
2. Upload a photograph or open the camera.
3. Preview the photograph.
4. Submit it for analysis.
5. View the analysis result.

Initially support:
- Wheat.
- Paddy.
- Mustard.

The results interface should support:

- Possible disease or crop condition.
- Confidence category.
- Explanation in simple Hindi.
- General safe next steps.
- An uncertainty message.
- Recommendation to contact a KVK/agricultural expert when necessary.

Important:

Do not claim that the AI provides a guaranteed diagnosis.

Do not invent disease detection results.

When the backend is unavailable, clearly label the interface as a demonstration and never present fabricated results as genuine AI analysis.

Keep the interface approachable and avoid overwhelming farmers with technical ML terminology.

## SCREEN 3: NEARBY MANDI FINDER

Allow users to:

- Select their district.
- Search for a commodity.
- Find nearby mandis.
- Switch between nearby mandis and all mandis.
- View market names.
- View distance where location information is available.
- View the latest reported price.
- Open market details.

Do not require GPS permission.

Manual district selection must always be available.

## SCREEN 4: MANDI PRICE COMPARISON

Build a clean comparison interface.

Include:
- Commodity selection.
- District selection.
- Market selection.
- Reported date.
- Minimum price.
- Maximum price.
- Modal price.
- Simple price comparison chart.

Use ₹/quintal where that is the source unit.

Clearly display the date of the reported price.

IMPORTANT: Agmarknet data is generally daily reported data. Do not call it an intraday live trading price.

Provide sorting and filtering without making the interface complicated.

## SCREEN 5: MSP INFORMATION

Include:
- Crop selector.
- Kharif/Rabi season selector.
- Marketing year selector.
- Official MSP amount.
- Unit.
- Previous-year comparison.
- Official notification source.

Clearly explain that MSP and actual mandi transaction prices are different.

Never invent MSP values.

## SCREEN 6: GOVERNMENT SCHEMES

Provide two main categories:

- Central Government Schemes.
- Haryana Government Schemes.

Include:
- Search.
- Scheme categories.
- Scheme name.
- Short description.
- Benefits.
- Eligibility.
- Required documents.
- Application procedure.
- Official application link.
- Last verified date.

Create a separate scheme details screen.

Do not make users read long paragraphs unnecessarily. Use simple language and structured sections.

## SCREEN 7: WEATHER INFORMATION

Include:
- Current weather.
- Temperature.
- Humidity.
- Wind speed.
- Weather condition.
- Selected district.
- Forecast for the next five days where available.

Distinguish current observations from forecasts.

Always show the observation or forecast issue time.

## SCREEN 8: WEATHER ALERTS

Create a dedicated alert screen.

Support:
- Heavy rainfall.
- Thunderstorms.
- Lightning.
- Hailstorms.
- Heatwaves.
- Cold waves.
- Other official district warnings.

Each alert should show:
- Severity.
- District.
- Hazard type.
- Official message.
- Issue time.
- Validity period.

Use clear red, amber and green visual indicators with accompanying text.

## SCREEN 9: RAINFALL FORECAST

Include:
- Selected district.
- Five-day rainfall forecast where available.
- Daily rainfall values if supplied by the provider.
- Probability where available.
- Simple bar chart.
- Forecast period.
- Data source.

Clearly mention that district-level forecasts are not precise farm-level predictions.

## SCREEN 10: PROFILE AND SETTINGS

Include:
- Language preference.
- Selected district.
- Location settings.
- Notification preferences.
- Privacy information.
- About FasalOne.
- App version.

Account creation should not be mandatory for basic browsing.

# 5. LANGUAGE AND LOCALISATION

The application must support:

- Hindi.
- English.

Hindi should be the default language for the initial farmer-focused experience, while allowing users to switch to English easily.

Use proper Hindi translations, not random machine-translated labels.

Do not hardcode text directly inside UI components.

Create a central localisation system so additional Indian languages can be introduced later.

# 6. BACKEND INTEGRATION PREPARATION

Our actual backend will be built separately using Python FastAPI and PostgreSQL.

Create a central API client with configurable base URL.

Prepare frontend service modules for these endpoints:

GET /api/v1/health

GET /api/v1/locations/districts

GET /api/v1/weather/current

GET /api/v1/weather/forecast

GET /api/v1/weather/alerts

GET /api/v1/weather/rainfall

GET /api/v1/mandis

GET /api/v1/mandis/prices

GET /api/v1/mandis/compare

GET /api/v1/msp

GET /api/v1/schemes

GET /api/v1/schemes/{scheme_id}

POST /api/v1/crop-doctor/analyze

GET /api/v1/crop-doctor/results/{result_id}

POST /api/v1/device/register

PATCH /api/v1/user/preferences

Use TypeScript interfaces for API responses.

Keep API calls outside UI components.

Create separate service modules for:
- Weather.
- Mandi.
- MSP.
- Schemes.
- Crop Doctor.
- User preferences.

Follow the standard response envelope described in the attached technical specification.

# 7. DATA ACCURACY AND SOURCE TRANSPARENCY

The future integrations will use:

- Agmarknet / data.gov.in for mandi prices.
- IMD for weather, warnings and rainfall.
- Official Haryana government portals for schemes.
- CACP, PIB and official government notifications for MSP.
- Our own validated ML model for AI Crop Doctor.

The frontend must be prepared to display:
- Source name.
- Source update time.
- Last fetched time.
- Data freshness status.
- Units.

Never fabricate real-world prices, MSP figures, government benefits, weather warnings or AI results.

If demonstration data is necessary, visibly label it "Demo Data".

# 8. INTERACTION AND PERFORMANCE

The application should feel interactive without becoming visually complicated.

Implement:
- Working navigation.
- Search.
- Filters.
- Dropdowns.
- Tabs.
- Expandable details.
- Functional buttons.
- Image upload preview.
- Language switching.
- Responsive layouts.
- Loading indicators.
- Error handling.
- Empty states.
- Offline/stale-data indicators.

Use subtle animations only where they improve usability.

Optimise for:
- Budget Android devices.
- Slow mobile internet.
- Small screens.
- Low memory usage.
- Fast initial loading.

Do not load large decorative images unnecessarily.

# 9. CODE QUALITY AND PROJECT STRUCTURE

Keep the code organised and reusable.

Separate:
- Screens.
- Reusable components.
- API services.
- Types and interfaces.
- Localisation.
- Theme.
- State management.
- Utilities.

Avoid:
- One giant component.
- Duplicate UI code.
- Hardcoded API URLs.
- Hardcoded provider credentials.
- Unnecessary dependencies.
- Fake backend integrations.
- Unused buttons.
- Unnecessary animations.

Provide clear naming conventions and comments where useful.

# 10. DEVELOPMENT APPROACH

Do not attempt to generate the entire application as one unstructured implementation.

Follow this order:

PHASE 1 — FOUNDATION
- Project structure.
- Theme and design system.
- Responsive app shell.
- Navigation.
- Language system.
- Reusable components.

PHASE 2 — CORE SCREENS
- Home dashboard.
- Mandi Finder.
- Mandi Comparison.
- MSP.
- Government Schemes.

PHASE 3 — WEATHER
- Weather dashboard.
- Weather alerts.
- Rainfall forecast.

PHASE 4 — AI CROP DOCTOR
- Crop selection.
- Image upload.
- Preview.
- Analysis loading state.
- Results interface.
- Uncertainty and expert escalation states.

PHASE 5 — INTEGRATION READINESS
- API client.
- TypeScript interfaces.
- Error handling.
- Loading and empty states.
- Environment configuration.
- Backend integration placeholders.

PHASE 6 — QUALITY CHECK
- Mobile responsiveness.
- Hindi and English validation.
- Accessibility.
- Navigation testing.
- Performance.
- Error-state testing.

After completing each phase, verify that existing functionality still works before proceeding.

# 11. STRICT DESIGN REQUIREMENTS

The final application should:

- Look like a polished real-world agricultural technology product.
- Be simple enough for a first-time smartphone user.
- Use consistent green-and-white branding.
- Have excellent Hindi readability.
- Keep the home screen uncluttered.
- Use cards only where they improve comprehension.
- Make primary actions immediately visible.
- Use clear labels rather than relying only on icons.
- Avoid unnecessary decorative content.

The design should prioritise usability over visual effects.

# 12. FINAL DELIVERABLES

At the end, provide:

1. Complete frontend source code.
2. Clear folder structure.
3. All requested screens.
4. Reusable component system.
5. Responsive mobile-first layout.
6. Hindi and English localisation.
7. API service layer.
8. TypeScript API interfaces.
9. Environment variable example.
10. README with installation and development instructions.
11. List of completed features.
12. List of features still using demo data.
13. Backend integration requirements.
14. Known limitations and unresolved issues.

# FINAL INSTRUCTION

The attached FasalOne Technical Project Specification is the primary source of truth.

Do not silently change the agreed feature scope, data sources, technical architecture or product direction.

If a requirement is technically impossible in Lovable, explain the limitation and implement the closest frontend-compatible solution without pretending that the actual backend functionality exists.

Build FasalOne as a reliable, simple and farmer-friendly product—not merely a visually attractive prototype.

**Our priority is usability, data accuracy, accessibility and maintainable architecture.**