# FasalOne redesign and Phase 1

## Plan

1. Establish semantic design tokens for the supplied dark claymorphism palette, a coordinated light theme, and system preference; use the uploaded FasalOne emblem without altering its proportions.
2. Refresh the shared header, home dashboard, service tiles, weather/market presentation, and navigation while retaining all existing routes, data sources, and truthful demo labels.
3. Extend the existing translation dictionary and shared preference provider so all screens support Hindi and English, with Hindi as the new-user default and saved language/theme/accessibility choices.
4. Add a separate notification-centre page and usable, saved category preferences, read/clear controls, and an honest empty state; keep existing IMD weather-alert routes intact and do not invent live events.
5. Refine the profile/settings screen, add focused tests, then validate key interactions and narrow-screen rendering and resolve preview errors.

## Technical details

- Reuse the existing TanStack routes, React context, translation dictionary, component library, local preference persistence, and data-query services; add no package dependencies.
- Preserve `/alerts` for weather alerts and place the notification centre at `/notifications`.
- Keep notifications local until an existing verified data source can trigger real events; never label illustrative data as live.