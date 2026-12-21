# SRA Vanilla JavaScript MVP

A multi-page, responsive SRA promotional MVP built with HTML, CSS, and vanilla JavaScript.

## Structure
- `index.html` — Home page with search, popular services, and featured worker ID cards
- `discover.html` — Directory with search, occupation filter, and working-area filter
- `favorites.html` — Saved worker profiles
- `my-requests.html` — Service requests saved in `localStorage`
- `worker-profile.html` — Individual worker ID card profile + request action
- `feedback.html` — Community feedback form
- `register.html` — Worker registration form (with photo shrinking)
- `join-as-worker.html` — Worker interest form
- `css/styles.css` — Layout and blue-gradient ID card styling (no barcode)
- `js/freelancers-data.js` — Occupations and sample worker profiles
- `js/config.js` — Central endpoint configuration (`formEndpoint`)
- `js/layout.js` — Shared header, mobile drawer, and footer
- `js/app.js` — Card rendering, filtering, favorites, requests, and forms

## Run locally
Serve the `SRA/` folder with any static server (e.g. VS Code Live Server or `python -m http.server`).
