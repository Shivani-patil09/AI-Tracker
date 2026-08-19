# AI Life Companion — Frontend (Phase 1)

React Native + TypeScript (Expo) frontend for the AI Life Companion, matching
the architecture in the Phase 1 SRS: Home, Calendar, AI Coach, and Analytics,
talking to the Orchestrator / Calendar / Life Data / Analytics microservices.

## Design direction — "Night Console"

A deep navy-charcoal dark theme (never pure black) built around the app's
signature moment, the 11:30 PM Night Review:

- **Amber glow** (`#FFB454`) — the Night Review / streak accent
- **Violet** (`#8C82FF`) — the AI Coach's voice
- **Teal** (`#4FD8C4`) — analytics and data
- **Syne** for headings, **DM Sans** for body copy, **IBM Plex Mono** for every
  timestamp, streak count, and metric — numbers read like a log, not a label.

All tokens live in `src/theme/index.ts`.

## Getting started

```bash
npm install
npx expo start
```

Requires Node 18+. Open in Expo Go (iOS/Android) or a simulator.

## Project structure

```
src/
  theme/        design tokens (colors, type, spacing, radius, shadow)
  types/        shared domain types, mirroring the FastAPI response shapes
  api/          one file per backend service + dummyData.ts
  hooks/        data-fetching hooks used by the screens
  components/   common/ + one folder per screen (home, calendar, coach, analytics)
  screens/      HomeScreen, CalendarScreen, AICoachScreen, AnalyticsScreen
  navigation/   bottom-tab RootNavigator
```

## Wiring up the real backend

Every file in `src/api/` is written against the endpoints in SRS section 11
(`/calendar/today`, `/life-data/today`, `/analytics/update`, etc.) and returns
dummy data by default. To switch to the live Orchestrator:

1. Set `EXPO_PUBLIC_API_BASE_URL` to the Orchestrator's base URL.
2. Flip `USE_DUMMY_DATA` to `false` in `src/api/client.ts`.

No component or screen needs to change — they only call the functions
exported from `src/api/*Api.ts`.

## Screens

- **Home** — daily dashboard: today's progress ring, water/sleep/mood snapshot,
  Night Review chip, chronological timeline, and compact metric cards.
- **Calendar** — Month/Week/Day views with an agenda list of colored event
  cards and a floating action button for creating events (Google Calendar
  sync is a Phase 2 wire-up point, per the SRS).
- **AI Coach** — chat-bubble conversation with a pulsing voice orb, typing
  indicator, and text input, scripted to open with a Night Review summary
  and ask only for missing fields.
- **Analytics** — segmented daily/weekly/monthly control, pure-SVG line and
  bar charts (sleep, water, task completion, mood), streak badge, and
  numbered insight cards.

## Notes

- Voice recording/`react-native-voice` and Google Calendar sync are stubbed
  behind the API layer per the SRS's Phase 1/Phase 2 split — swap in real
  implementations without touching the UI.
- Charts are built directly on `react-native-svg` primitives (no charting
  library), matching the pure-SVG approach used elsewhere.
