<!-- Sync Impact Report:
Version change: None -> 1.1.0
List of modified principles:
  - Performance Standards (new)
  - Stack Decisions (new)
  - Pixel-Perfect Design Rules (new)
  - Development Standards (new)
  - Security & Accessibility (new)
Added sections: None
Removed sections: PRINCIPLE_6_NAME, SECTION_2_NAME, SECTION_3_NAME and their content.
Templates requiring updates:
  - .specify/templates/plan-template.md ⚠ pending
  - .specify/templates/spec-template.md ⚠ pending
  - .specify/templates/tasks-template.md ⚠ pending
  - All command files in .specify/commands/*.toml ⚠ pending
  - README.md ⚠ pending
  - docs/quickstart.md ⚠ pending
Follow-up TODOs: TODO(RATIFICATION_DATE): Original adoption date.
-->
# Wish-Basket Constitution

## Core Principles

### Performance Standards
Target a Lighthouse score of 90+. Use Next.js Image optimization for all product kits.

### Stack Decisions
Framework: Next.js 15.5.11 (App Router) with TypeScript.
Styling: Tailwind CSS. Use a strict 8px spacing scale.
CMS: Sanity.io (Headless). Products should fetch data from that headless.
Deployment: Vercel (Production/Preview branches).

### Pixel-Perfect Design Rules
The "Premium" Look: Use rounded corners (rounded-2xl or 24px), soft shadows (shadow-sm), and plenty of whitespace.
Color Palette:
Primary: Soft Teal/Trust Blue (for stability).
Accent: Warm Gold (for the "Gift" feel).
Background: Off-white #FAFAFA (to avoid harsh screen glare).
Typography: Use a clean Sans-serif (like Inter or Montserrat). Headings should have a slight letter-spacing reduction for a modern look.

### Development Standards
Directory Structure: All code resides in the /frontend directory. Components must be stored in /frontend/components/ (broken down by ui, shared, and features).
Naming Conventions:
Components: PascalCase (e.g., GiftRegistryCard.tsx).
Variables/Functions: camelCase.
Sanity Schemas: kebab-case.
Type Safety: Strict TypeScript. No any types allowed. Define interfaces for all Sanity document types.
Agents: SpecifyPlus (via Gemini) is the primary developer.

### Security & Accessibility
Accessibility: All images must have descriptive alt text (especially AI avatars). Minimum contrast ratio of 4.5:1.
Data Integrity: Ensure Sanity webhooks are used to update "Stock Levels" (Kit availability) in real-time to prevent over-donating.

## Governance
All PRs/reviews must verify compliance.
Complexity must be justified.
Use this Constitution for runtime development guidance.

**Version**: 1.1.0 | **Ratified**: TODO(RATIFICATION_DATE): Original adoption date. | **Last Amended**: 2026-02-01