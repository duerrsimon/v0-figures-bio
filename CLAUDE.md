# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Figures.Bio is a scientific illustration database built with Next.js 15 (App Router). It showcases peer-reviewed biological illustrations made with openly licensed BioIcons. The app is auto-synced from v0.app and deployed on Vercel.

## Commands

- `pnpm dev` — start dev server
- `pnpm build` — production build (TypeScript and ESLint errors are ignored via next.config.mjs)
- `pnpm lint` — run ESLint

## Architecture

**Framework:** Next.js 15 with App Router, React 19, TypeScript, Tailwind CSS 3, pnpm.

**Routes:**
- `/` — home page with hero + illustration grid
- `/illustration/[id]` — illustration detail page (client component)
- `/advisory-board` — static advisory board member listing

**Data layer:** All data is hardcoded in `lib/data.ts` — no database or API. This file exports TypeScript interfaces (`Illustration`, `BioIcon`, `Review`, `Version`, `Author`, etc.) and the `illustrations` array. The `getReviewStatus()` helper computes review state (needs 2 reviews for "peer-reviewed" status).

**UI components:** Uses shadcn/ui (new-york style) in `components/ui/`. Domain components live in `components/` root — key ones are `illustration-detail.tsx`, `illustration-grid.tsx`, `hero.tsx`, `interactive-illustrations.tsx`, `review-modal.tsx`, `version-history.tsx`, `author-details.tsx`, `comments.tsx`.

**Path aliases:** `@/*` maps to project root (configured in tsconfig.json). Import UI as `@/components/ui/...`, utils as `@/lib/utils`, data as `@/lib/data`.

**Styling:** Tailwind with CSS variables for theming (defined in `app/globals.css`). Dark mode configured via class strategy but not actively used. Custom emerald color palette in tailwind.config.ts.

**Icons:** lucide-react for UI icons.
