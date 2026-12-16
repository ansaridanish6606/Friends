# Best Friend Surprise Website 💜

A responsive, glassmorphism-style friendship gift built with React, Vite and Framer Motion.

## Personalise it
1. Open `src/data/content.js`.
2. Change `friendName`, `friendshipLetter`, `reasons` and `funnyMessages`.
3. Add your own images to `public/images/` using `friend-1.jpg` through `friend-6.jpg`.
4. Edit titles and captions in `src/data/photos.js`.

Missing photos show friendly placeholders automatically.

## Run locally
Install Node.js (LTS), then in this folder run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build
```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages
1. Create a new GitHub repository and upload this project.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **GitHub Actions**.
4. Create `.github/workflows/deploy.yml` (included in this project).
5. Push to the `main` branch. GitHub Actions will build and publish the site.

The Vite config uses `base: "./"` so project assets resolve correctly on GitHub Pages.

## Notes
- The music toggle is currently a visual control only; add your own audio file and wire playback before using it.
- All content is editable in `src/data/content.js`.
