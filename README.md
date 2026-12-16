# PickAI

PickAI is a free directory for discovering and comparing AI tools. Explore tool categories, compare features and pricing, find free plans and alternatives, and check offers with links to their sources. PickAI links to provider websites; it does not host or provide AI models.

## Features

- Search and browse AI tools by category and features
- Compare tools, pricing, and plans
- Find free access options, alternatives, and offers
- Save favorites and build shareable tool stacks
- Review source links and last-verified dates for catalog details

## Getting started

You’ll need Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run typecheck` | Run the TypeScript type checker |

## Project structure

- `src/app/` — Next.js routes and global styles
- `src/components/` — Shared UI and interactive features
- `src/data/` — Tool, category, review, and offer catalog data
- `src/lib/` — Shared types and utilities

Catalog content is maintained in the repository under `src/data/`. Tool and offer entries include source URLs and verification dates; check the linked provider pages for the latest pricing, availability, and eligibility.
