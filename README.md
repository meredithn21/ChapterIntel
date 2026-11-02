# Ice Cream Association of America

An eleven-page educational desktop website using Next.js, TypeScript, local Fraunces and DM Sans fonts, shared design tokens and one data-driven chapter template. All people and content are fictional.

## Run and build

Use Node 22 or newer. Run `npm ci`, then `npm run dev`. Production: `npm run build` and `npm start`. Checks: `npm run typecheck`, `npm run lint`, `npm run validate`.

## Content and assets

Edit `data/chapters.json` to change chapter content. `app/site.tsx` is the shared directory/chapter UI; `app/globals.css` contains palette tokens and desktop layouts. The export is the same JSON used by the site, with no lossy transformation. See `data/DICTIONARY.md` and `data/provenance.json`.

The dataset snapshot starts at **November 1, 2026** and is advanced deliberately by editing `snapshotDate` in `data/chapters.json` (planned weekly updates). Dates do not advance with the computer clock; published items (newsletters, leader term starts) may not be dated after the current `snapshotDate`; events may be future-dated; `snapshotDate` may only move forward and may not exceed the real date when validated. `npm run validate` enforces all three. Each content update sets `snapshotDate` to its go-live day. Supplied event dates, counts and publication periods are preserved. Missing inventories are synthesized only where requested; other gaps remain empty. The provisional **Norfolk-to-North-Dakota** mapping follows the brief; the preceding research conversation identified NYC rather than Norfolk, so the mapping is a provisional instruction, not a verified source identity. North Dakota's unreviewable external calendar means event dates are unknown, not that the chapter has no activity.

Some rosters represent synthetic replacements for unverified data. Wichita preserves the observed minimum of twelve, without claiming that the source roster was complete. Virginia Commonwealth has two unnamed placeholders and no named leaders. Duluth has nine named leaders and three vacancies. Newsletter and report inventories deliberately vary. Madison fiscal-quarter labels do not imply a defined fiscal calendar. Newark's 2024–2025 period report and calendar-year 2025 report have distinct IDs.

The zero-roster chapters have synthetic secretary welcome bylines outside the roster; these do not populate missing leadership listings. All narrative content, event times/locations, identities and document contents are synthetic. Research limitations stay in provenance rather than public descriptive copy.

Approved references are preserved in `design-reference/`. Production assets live in `public/assets/`. The reusable SVG logo follows the v2 cone/CAA lockup, scoop order and waffle pattern. The annual-report icon is a clean SVG tracing faithful to the supplied transparent asset, which is also retained. Fonts are bundled locally by the build.

## Demonstration interactions

Search filters chapter names. Chapter navigation scrolls to sections. Archive buttons expose all local records. Native accessible dialogs display synthetic events, newsletters and reports; Escape closes them and focus returns to the opener. No membership, authentication, contact, payment or registration service exists. Social icons are non-link placeholders. Exactly eleven content routes are defined, plus four illustrative LinkedIn stub pages under `/social/`, plus framework error handling.

## GitHub and Vercel

Intended repository: https://github.com/meredithn21/ChapterIntel . No existing repository was configured in the starting workspace. Push only reviewed source, assets, lockfile and documentation; ignore dependency/build folders and credentials. Import the repository in Vercel using Next.js with the repository root as project root (or configure `icaa-site` if integrated as a subfolder into an existing repository). Run production checks before `vercel --prod`. Verify all routes after deployment. Authentication and the intended Vercel account/project must be established before publishing; do not infer a team or project.

## Production deployment

Live site: https://chapterintel.vercel.app . Vercel project: `meredith4/chapterintel`. Production deployment was uploaded with the Vercel CLI and verified on all eleven routes, including direct chapter loads, production assets, footer and a live event dialog. The automatic GitHub repository connection failed in Vercel; future pushes do not automatically publish until repository access is connected. Use `npx vercel --prod --scope meredith4` from this checkout for manual deployments. Local `.vercel/` identity is ignored.


## Approved visual identity
The current approved references are in `design-reference/`: visible-I logo v3, brand board v4, and the chapter scoops with colored outlines. Primary colors are Celadon, Beige, Soft Apricot, Cotton Candy, Taupe Grey, and Vanilla Bean; secondary colors are Lavender Cream, Strawberry Cream, Pistachio, Peach Ice Cream, and Coffee Cream. Exact values are in `data/brand-palette.json`. Chapter scoops share one SVG contour in a 3–3–3–1 desktop grid, with coordinated colored outlines and taupe Fraunces names. Neighboring horizontal/vertical scoops have different fills. DM Sans is used for body text and controls.
