# Agustin Magnago · Game Developer Portfolio

Live: https://amagnago.github.io/Portfolio/

React + Vite + Tailwind, with a lazy-loaded Three.js viewer for the 3D models. Every push to `main` builds and deploys to GitHub Pages through `.github/workflows/deploy.yml`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173/Portfolio/
npm run build    # type-check + production build into dist/
```

## Editing content

All text lives in `src/data/`, so you rarely need to touch components:

| File | What it controls |
| --- | --- |
| `profile.json` | Name, role, tagline, bio, stats, availability badge, email, CV, social links |
| `games.json` | Games: status, role, highlights ("What I built"), tech, cover, gameplay clips, links (`itch`, `steam`, `trailer`, `github`) |
| `experience.json` | Work history timeline and education |
| `models.json` | 3D models (`.glb`) and their animation preview GIFs |
| `skills.json` | Toolkit groups shown in About |

Media goes in `public/assets/...` and is referenced from JSON as `/assets/...`.

- `coverStyle: "art"`: the cover is full key art and is cropped to fill the card. Gameplay plays on hover.
- `videos: []`: fine for games without clips yet. Add stills to `screenshots` and they show instead.
- `coverStyle: "logo"`: the cover is a transparent logo. Gameplay always plays, with the logo on top.

Embedded animation clips in a `.glb` show up automatically as buttons in the 3D viewer.
