# CalMU AI Incubator · Founder CRM

Personal outreach CRM for pitching the Moonshot Residency. Track each founder conversation through:

1. Reach Out
2. Introduction
3. NDA signed
4. Advanced Conversation
5. Onboarded

Records stay in this browser via local storage.

On first load, the 196 YC F26 Demo Day companies in `src/lib/ycF26.json` are added at Reach Out, one record per company. Founder details come from the public YC company profiles. Companies with no listed founders are excluded.

## Run

```bash
npm install
npm run dev
```

Open the local URL Vite prints, usually `http://localhost:5173`.

## Deploy

Pushes to `main` build the app and publish it to GitHub Pages.
