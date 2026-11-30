# Girl Frontline 2 Exile Box Collection Tracker

A responsive, frontend-only collection tracker for Girl Frontline 2 Exile.

Built with React, TypeScript, Vite, React Router, and shadcn-style UI components. Support github page deployment.

## Feature

Use the portrait button to toggle ownership and the level controls to set each doll from 0 to 6.

**Save** stores the collection in the current browser.

**Share** copies a URL containing the collection, which anyone can open to view the same state.

## Run locally

```sh
npm install
npm run dev
```

## Build locally

```sh
npm run build
```

## Deploy to GitHub Pages

This project uses Vite's relative asset base (`./`) and React Router's `HashRouter`, so it works from a GitHub Pages project URL such as `https://<owner>.github.io/<repository>/`.

This project is already include an workflow file to deploy to github page.
