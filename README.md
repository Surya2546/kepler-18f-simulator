# Kepler-186f Planetary Simulator — prototype 0.1

A browser-based React + Three.js prototype with:
- Interactive procedural 3D globe (drag to rotate, scroll to zoom)
- Procedural Earth-inspired surface with WASD/arrow movement and Space to jump
- Gravity laboratory (Earth / Kepler-186f model / custom gravity)
- Orbital-year progress simulation

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Build for hosting

```bash
npm run build
```

Deploy the generated `dist/` directory to Vercel, Netlify, or another static host. For Vercel, import this project and use the default Vite settings.

## Scientific notes

Kepler-186f's 129.9-day orbital period and approximate radius are based on published exoplanet data. The mass value is an estimate and is uncertain. The prototype derives a model surface gravity from the approximate mass and radius using `g/gEarth = massEarth / radiusEarth²`; it is not a measured surface-gravity value.

Kepler-186f's surface geography, surface conditions, atmosphere, and rotation period are not known. The globe map and walkable terrain are procedural, Earth-inspired visualizations and must not be mistaken for observed imagery. The 24-hour rotation setting is an editable placeholder for future day/night work, not an established fact.

The gravity experiment uses ideal projectile motion for a vertical jump: `height = v²/(2g)` and `airtime = 2v/g`, assuming equal take-off velocity, no air resistance, and level ground. The walkable surface receives the model gravity from the shared planet configuration. Its jump velocity is currently a prototype constant and will become an adjustable player control in a later iteration.
