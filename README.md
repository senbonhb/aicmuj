# AIC MUJ website

Next.js (App Router, TypeScript, Tailwind v4, Motion) build of the AIC MUJ Figma design.

## Run it

```powershell
npm install
npm run dev
```

Open the address it prints (http://localhost:3000, or the next free port if 3000 is busy).
To pick a port yourself: `npm run dev -- --port 3107`.

Production build: `npm run build` then `npm start`.

## Forms (Apply, Contact, Subscribe)

Forms send through [Web3Forms](https://web3forms.com). Get a free access key there, then put it in `.env.local`:

```
NEXT_PUBLIC_WEB3FORMS_KEY=your-access-key
```

Restart the dev server after changing it. Without a key the forms show a "not connected yet" error.

## Pages

`/` home, `/programmes`, `/startups`, `/facilities`, `/events`, `/about`, `/team`, `/partners`, `/contact`, `/apply`
(`/apply?programme=incubation` preselects a programme).

## Content still to confirm with AIC

Names, numbers, startups, events, mentors and partners are placeholders. Shared data lives in `src/lib/site.ts`;
page copy lives in each `src/app/*/page.tsx`. Photos are in `public/media/`; dashed boxes mark where real photos go.
