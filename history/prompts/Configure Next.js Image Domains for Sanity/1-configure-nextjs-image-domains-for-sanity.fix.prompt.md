---
id: 1
title: Configure Next.js Image Domains for Sanity
stage: fix
date: 2026-02-01
surface: agent
model: gemini-1.5-pro
feature: nextjs-image-config
branch: main
user: 
command: 
labels: ["next.js", "sanity", "image", "configuration", "bug-fix"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files_yaml:
  - frontend/next.config.ts
tests_yaml:
  - 
prompt_text: |-
  error :"Invalid src prop (https://cdn.sanity.io/images/uvfyb6bo/production/bafdbf6d7f7c7712cb359990f68e5ffb4cc6bb49-358x272.png?fit=max&auto=format) on `next/image`, hostname "cdn.sanity.io" is not configured under images in your `next.config.js "
response_text: |-
  I have updated `frontend/next.config.ts` to include `cdn.sanity.io` in the `images.domains` configuration. This should resolve the "Invalid src prop" error.
---
