# Wall Calendar

A React-based wall calendar app with modular components for calendar rendering, date navigation, themed presentation, and lightweight note-taking.

## Why this structure

- Component-driven UI keeps responsibilities clear (calendar grid, day cell, hero area, notes panel, range/spiral bars, theme switcher).
- Custom hooks (`useCalendarNav`, `useDateRange`, `useNotes`) isolate stateful logic from presentation for easier maintenance.
- Utility modules centralize constants and date helpers, which reduces duplicated date logic across components.
- CSS Modules provide component-level style scoping to avoid global style collisions.

## Run locally

### Prerequisites

- Node.js 18+ (or 20+ recommended)
- npm

### Install and start

```bash
npm install
npm start
```

The app runs in development mode at `http://localhost:3000`.

### Build for production

```bash
npm run build
```

### Run tests

```bash
npm test
```
