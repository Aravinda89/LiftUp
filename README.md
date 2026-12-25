# LiftUp

**Live app:** https://aravinda89.github.io/LiftUp/

A web app with a weekly plan (four lifting days, one cardio day, one kickboxing day), a muscle warm-up and cool-down for every session, effective exercises for each muscle, and training rules. Tick off sets, minutes and rounds as you train; progress is kept in your browser and starts fresh each Monday. Pick from six colour themes, each with a light and dark version.

```
npm install
npm run dev
```

- `src/data/` holds the exercises, weekly plan and training rules. Edit these to change the content.
- `src/screens/` holds one file per screen.
- Pushing to `main` publishes the app to GitHub Pages (see `.github/workflows/deploy.yml`).
- `npm run build` checks types and builds the site into `dist/`. The built page has a Content Security Policy (see `vite.config.ts`), so anything loaded from another site must be added there first.
