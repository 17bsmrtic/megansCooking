# Cooking lesson signup site

Angular 19. To run it:

    npm install
    npm start

Then open http://localhost:4200.

## What to edit

- `src/app/site.config.ts`: name, email, address, and where signups are sent
- `src/app/lessons.ts`: the schedule, prices and seats
- `src/app/home/home.component.html`: homepage wording and the questions

## Receiving signups

Until `signupEndpoint` is set, the site is in preview mode: signups stay in the
visitor's browser and nobody is notified. Paste in the URL of a form service that
accepts JSON (Formspree, for example) and each signup is posted there.

Seat counts come from `taken` in `lessons.ts`. With no database behind the site,
update that number as people sign up.

## Publishing

`npm run build` writes the site to `dist/megans-site/browser`. For GitHub Pages
under a repository name, build with `npm run build -- --base-href /repo-name/`.
# megansCooking
