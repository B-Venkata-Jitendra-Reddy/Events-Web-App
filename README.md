# AAGAMANA 2K26 — cinematic mobile-first website

## Run locally
1. Install Node.js LTS.
2. Extract this folder.
3. Open the folder in VS Code.
4. In the VS Code terminal run:
   npm install
   npm run dev
5. Open the local URL printed by Vite (usually http://localhost:5173).

## Assets
Images are in `public/images/`. Music is in `public/audio/intro-music.mp3`.
The audio begins only after the visitor taps START EXPERIENCE because mobile browsers block autoplay with sound.

## Customize
- Event date/time: `src/components/MainExperience.jsx`, `EVENT_DATE`.
- Venue wording and map search: same file, Location section.
- Intro scene order: `scenes` array in `src/components/Intro.jsx`.
- Main page sections: `src/components/MainExperience.jsx`.
- Visual styling: `src/index.css`.

## Build for deployment
npm run build
Upload the generated `dist` folder to your hosting provider.

## Notes
This is an original GTA-inspired fan-style design, not an official Rockstar Games website. The supplied artwork is used as provided by you; confirm you have permission to publish each image/audio asset publicly. The title treatment uses Anton as a bold condensed substitute rather than copying the proprietary GTA logo/font.
