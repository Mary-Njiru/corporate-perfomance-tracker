# Performance Tracker

A corporate career performance dashboard built with React + Vite.

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Features

- **Overview** — summary stats, PIE framework breakdown, quarterly completion, proof-of-impact tracker
- **All Tasks** — filterable table (status / PIE / quarter), inline checkbox toggle, click-to-edit
- **By Quarter** — same table grouped into Q1–Q4 sections
- **Brag Doc** — dark cards formatted for review conversations; flags missing impact statements
- **Add / Edit modal** — all 15 task fields, skill toggle buttons, delete in edit mode
- **CSV import / export** — round-trip safe via the export button
- **localStorage persistence** — survives page refresh with zero config

## Project Structure

```
src/
├── main.jsx              # React root mount
├── App.jsx               # Tab routing + modal wiring
├── index.css             # Global resets + Google Fonts import
├── api/
│   └── storage.js        # localStorage adapter (Supabase adapter in comments)
├── components/
│   ├── Topbar.jsx
│   ├── Tabs.jsx
│   ├── Overview/
│   │   └── OverviewTab.jsx
│   ├── Tasks/
│   │   ├── TaskTable.jsx
│   │   └── TaskRow.jsx
│   ├── Modal/
│   │   └── TaskModal.jsx
│   └── BragDoc/
│       └── BragCard.jsx
├── hooks/
│   └── useTasks.js       # CRUD, filters, CSV import/export
└── utils/
    ├── constants.js      # All option arrays + seed data + EMPTY_TASK
    ├── taskHelpers.js    # Badge colour maps, derived stats helpers
    └── csv.js            # CSV parser + serializer
```

## Switching to Supabase

Open `src/api/storage.js` and follow the comments — the Supabase adapter is pre-written. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in a `.env` file and swap the adapter export.
