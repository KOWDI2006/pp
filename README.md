# Personal Portfolio – React + Vite

A responsive personal portfolio built with React, JavaScript and CSS.

## Requirements
- Node.js LTS
- npm
- VS Code (recommended)

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Personalize before publishing
1. Edit `src/data.js` with your real name, email, education, skills, project details and profile links.
2. Add your own resume PDF as `public/resume.pdf`.
3. Replace placeholder project links (`#`) with real repository or demo links.
4. Check all links and test on mobile.

## Deploy
Push the project to GitHub, then import the repository into Vercel. Vercel detects Vite automatically. The build command is `npm run build` and output directory is `dist`.

## Notes
The contact form opens the visitor's default email application using `mailto:`. It does not store or send messages through a backend server.
