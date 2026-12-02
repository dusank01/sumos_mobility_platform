# SuMoS Student Mobility Portal

Pick a home and a destination institution and get links to the services of both
(AI assistant, FAQ, documents, course information, mobility office).
Built from the SuMoS Figma design (desktop 1440, mobile 390).

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the build
```

Requires Node 20+.

## Stack

- React + Vite + TypeScript, React Router (state in the URL: `/services?from=fon&to=fov`)
- `react-aria-components` for the institution select and the Change institutions dialog
  (keyboard, screen readers, focus trap; bottom sheet with drag-to-close on mobile)
- Plain CSS with design tokens: `src/styles/tokens.css`

## Content

- **Institutions and service links:** `src/data/catalog.json`
  (from *SuMoS_Portal_Link_Map.xlsx*; `url: null` shows "Not available yet").
- **Footer and Green Mobility Tool links:** `src/config.ts`
- **Fonts:** Gilroy, self-hosted from `public/fonts/` (commercial font, check the licence).

## Demo states

- `/services?from=fon&to=fov&simulate=error`: error state (Try again succeeds)
- `/services?from=fov&to=other`: destination that is not a SuMoS partner
