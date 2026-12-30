# CalMU AI Incubator · Founder CRM

Personal outreach CRM for pitching the Moonshot Residency. Track each founder conversation through:

1. Reach Out
2. Introduction
3. NDA signed
4. Advanced Conversation
5. Onboarded

Records stay in this browser via local storage.

The pipeline follows `CalMU Founder Pipeline` as of 29 December 2026: 14 conversations at Introduction, including Floodgate, and 108 outreach companies at Reach Out. YC F26 profiles in `src/lib/ycF26.json` fill in founder details where a company matches. Hardware, robotics, manufacturing, chip design, defense and deep tech companies are left out.

## Run

```bash
npm install
npm run dev
```

Open the local URL Vite prints, usually `http://localhost:5173`.

## Deploy

Pushes to `main` build the app and publish it to GitHub Pages.
