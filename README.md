# Manibharathi S · Test Engineer

A React and TypeScript portfolio built with TanStack Router and Vite. The three work examples are based on testing responsibilities at Whizlabs. The artwork is illustrative.

## Run locally

Install dependencies with `npm ci`, then run `npm run dev`. Open the URL printed by Vite.

## GitHub Pages

[View the portfolio](https://iamsunildev.github.io/mani-s-portfolio/). Every push to `main` triggers the [deployment workflow](.github/workflows/pages.yml). It reads the site's base path from GitHub Pages, runs the TypeScript checks and Vite build, and publishes only `dist/`.

To test the project path locally, run `npm run build -- --base=/mani-s-portfolio/`, then `npm run preview -- --base=/mani-s-portfolio/`. Open the URL printed by Vite. Project links such as [Payments & subscriptions](https://iamsunildev.github.io/mani-s-portfolio/?project=payments) use query strings so they can be refreshed on a static host.

For hosting at a domain root, use `npm run build` without a base override.

## Updating the portfolio

- Edit project descriptions, skill groups, email, and LinkedIn in [content.ts](src/content.ts).
- Edit the introduction, metrics, employment, and education in [main.tsx](src/main.tsx).
- Replace [the résumé](public/Manibharathi-S-Resume.pdf) to update the download. This PDF includes a phone number. Anyone with access to the deployed website can download it.
- The “Catch me!” button opens the five-round bug hunt in [Dialog.tsx](src/Dialog.tsx).

## Mascot

The [bug detective](public/bug.webp) was generated with the built-in ImageGen tool, then encoded as WebP. The original prompt follows.

> Use case: stylized-concept. Asset type: a single isolated striking luxury 3D character render for a playful software test engineer's website. On pure seamless solid white #FFFFFF studio background. Create an original extremely charming black fuzzy round bug detective mascot. A floating fluffy spherical rich charcoal-black little bug creature made of velvety fine black fur. Two thin curving black antennae with round black ball tips sticking up above its head. Its huge, very expressive, closely spaced white oval cartoon eyeballs have glossy black pupils with little reflected catchlights. It is curiously peering DIRECTLY AT THE VIEWER through a big handheld magnifying glass over just ONE eye on the viewer's LEFT. The glass enlarges that one eye a bit. Oversize round shiny graphite black rim, clear colorless lens with real studio reflections, chunky glossy vivid violet purple handle angled down toward the LOWER LEFT gripped by a little articulated white cartoon glove. The other thin black arm and white glove stretches casually out to the right. Just two thin bendy short black legs, in a fun energetic mid-stride jump in midair, wearing two chunky stunning saturated electric violet purple high top sneakers with thick white soles and dimensional white laces. One sneaker extends forward, other kicked back. No wings, no clothes beyond the sneakers and gloves, no nose, no mouth. Cute designer collectible toy proportions, iconic simple silhouette, the fur ball itself is both body and head, large compared to the shoes. Very high-end tactile CGI advertising art with very detailed silky fuzzy hair particles, crisp product lighting, slightly asymmetric, joyful mischievous energy. A soft diffused light gray elliptical drop shadow below his shoes on the white floor, clearly airborne. Square composition, character fills almost the entire image, leave a slim white margin ensuring all tips and shoes fully in frame. No text, no letters, no branding, no extraneous props, no scenery, no border, no doodles or graphic elements.
