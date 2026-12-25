# Alpha Fitness Studio

This is where the gym's content is edited: home page text, programs, plans and prices, timings, trainer, gallery photos and contact details. The website reads it from Sanity, and anything left empty keeps the text already on the site.

## Set up once

1. Make a free account at https://www.sanity.io and create a project (dataset: `production`, public).
2. Copy the Project ID from https://www.sanity.io/manage and paste it in two places:
   - `studio/sanity.project.js` (`projectId`)
   - `index.html`, the line `const SANITY={projectId:''...}` near the end
3. In https://www.sanity.io/manage, open the project, then API, then CORS origins, and add `https://hira04irshad.github.io` (no credentials needed).
4. In this folder, run:

```
npm install
npx sanity login
npx sanity deploy
```

The Studio then lives at https://alpha-fitness.sanity.studio (pick another name if that one is taken).

## Edit locally

```
npm run dev
```
