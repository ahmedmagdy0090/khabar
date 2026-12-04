# خبر (Khabar)

Static site, no build step. Plain HTML, CSS, JS. Arabic RTL, dark.

## Publish on GitHub Pages (2 steps)
1. Create a public repo and upload everything in this folder (keep `.nojekyll`).
2. Repo > Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)` > Save.
   The site appears at `https://USERNAME.github.io/REPO/`.

## Add a new episode
Edit `data.js` (title, intro, sections, and `audio: "episode-YYYY-MM-DD.mp3"` once you have the file).
The n8n workflow sends you `episode.json` and the WAV on Telegram; copy them in.
