# Reverse Lap — G0568

A responsive, single-screen 2D racing game built with HTML5 Canvas and vanilla JavaScript ES modules.

## Play
Open [the GitHub Pages site](https://shivadarrshni18-debug.github.io/racegame/) after Pages deployment is enabled, or run locally:
1. Download/clone this repository.
2. Open the folder in VS Code.
3. Start a local server (VS Code Live Server, or `python -m http.server 5500`).
4. Visit `http://localhost:5500`.

## Game
- **Level 1 — The Warm-up:** forward driving, static barriers, one clean lap.
- **Level 2 — Reverse Lap:** reverse-direction driving, dual targets and moving hazards.
- Keyboard: WASD or arrow keys. Space pauses.
- Mobile: on-screen touch controls.
- Responsive layout adapts to phones, tablets and desktop screens.

## Deploy to GitHub Pages
1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` publishes the site on every push to `main`.
4. Wait for the Pages workflow to finish, then open the Pages URL above.

No build step or external runtime dependency is required. Google Fonts are an optional visual enhancement; system fallbacks are included.

## Project structure
- `index.html` — screens and game interface
- `assets/css/` — responsive styling
- `assets/js/` — game loop, input, physics, track, rendering and UI
- `.github/workflows/` — Pages deployment

## License
MIT.