---
id: 1
title: Update Project Constitution
stage: constitution
date: 2026-02-01
surface: agent
model: gemini-1.5-pro-api
feature: none
branch: main
user: user
command: /sp.constitution Performance: Target a Lighthouse score of 90+. Use Next.js Image optimization for all product kits.Stack Decisions Framework: Next.js 15.5.11 (App Router) with TypeScript. Styling: Tailwind CSS. Use a strict 8px spacing scale. CMS: Sanity.io (Headless). products should fetch data from that headless. Deployment: Vercel (Production/Preview branches). 🎨 Pixel-Perfect Design Rules The "Premium" Look: Use rounded corners (rounded-2xl or 24px), soft shadows (shadow-sm), and plenty of whitespace. Color Palette: Primary: Soft Teal/Trust Blue (for stability). Accent: Warm Gold (for the "Gift" feel). Background: Off-white #FAFAFA (to avoid harsh screen glare). Typography: Use a clean Sans-serif (like Inter or Montserrat). Headings should have a slight letter-spacing reduction for a modern look Development Standards Directory Structure: All code resides in the /frontend directory. Components must be stored in /frontend/components/ (broken down by ui, shared, and features). Naming Conventions: Components: PascalCase (e.g., GiftRegistryCard.tsx). Variables/Functions: camelCase. Sanity Schemas: kebab-case. Type Safety: Strict TypeScript. No any types allowed. Define interfaces for all Sanity document types. Agents: SpecifyPlus (via Gemini) is the primary developer. 🔒 Security & Accessibility Accessibility: All images must have descriptive alt text (especially AI avatars). Minimum contrast ratio of 4.5:1. Data Integrity: Ensure Sanity webhooks are used to update "Stock Levels" (Kit availability) in real-time to prevent over-donating. note : first see the code and check we can resuse the code to avoid repetitiveness and using DRY principle - and first confirm to overwrite the code.
labels: ["constitution", "update"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
tests:
---

## Prompt

/sp.constitution Performance: Target a Lighthouse score of 90+. Use Next.js Image optimization for all product kits.Stack Decisions
Framework: Next.js 15.5.11 (App Router) with TypeScript.

Styling: Tailwind CSS. Use a strict 8px spacing scale.

CMS: Sanity.io (Headless). products should fetch data from that headless.

Deployment: Vercel (Production/Preview branches).
🎨 Pixel-Perfect Design Rules
The "Premium" Look: Use rounded corners (rounded-2xl or 24px), soft shadows (shadow-sm), and plenty of whitespace.

Color Palette:

Primary: Soft Teal/Trust Blue (for stability).

Accent: Warm Gold (for the "Gift" feel).

Background: Off-white #FAFAFA (to avoid harsh screen glare).

Typography: Use a clean Sans-serif (like Inter or Montserrat). Headings should have a slight letter-spacing reduction for a modern look
Development Standards
Directory Structure: All code resides in the /frontend directory. Components must be stored in /frontend/components/ (broken down by ui, shared, and features).

Naming Conventions:

Components: PascalCase (e.g., GiftRegistryCard.tsx).

Variables/Functions: camelCase.

Sanity Schemas: kebab-case.

Type Safety: Strict TypeScript. No any types allowed. Define interfaces for all Sanity document types.
Agents: SpecifyPlus (via Gemini) is the primary developer.
🔒 Security & Accessibility
Accessibility: All images must have descriptive alt text (especially AI avatars). Minimum contrast ratio of 4.5:1.

Data Integrity: Ensure Sanity webhooks are used to update "Stock Levels" (Kit availability) in real-time to prevent over-donating.
note :  first see the code and check we can resuse the code to avoid repetitiveness and using DRY principle - and first confirm to overwrite the code.

## Response snapshot

Updated constitution to version 1.1.0. Flagged dependent templates and documentation for review.

## Outcome

- ✅ Impact: Constitution updated successfully with new principles.
- 🧪 Tests: N/A
- 📁 Files: 1 file modified
- 🔁 Next prompts: Review and update dependent templates and documentation.
- 🧠 Reflection: Successfully updated the project constitution based on user input, ensuring all new principles were incorporated and old placeholders removed. Identified and flagged dependent files for future consistency checks.

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A
