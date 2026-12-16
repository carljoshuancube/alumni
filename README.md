# alumni
Schools of Zimbabwe — Heritage. Enterprise. Legacy.

An alumni web app for 20 Zimbabwean schools: video intro, daisy-wheel school picker, fact-file pages in each school's uniform colours, uniform and crest slideshow, JPEG share cards, tour booking and Roll Call sign-up sent to the alumni admin on WhatsApp.

## What's here

- `index.html` — the whole site in one file (React, styles and data built in). Open it in a browser or serve the folder.
- `img/01.jpg`–`img/20.jpg` — uniform portraits; `img/c01.jpg`–`img/c20.jpg` — school crests.
- `intro.mp4`, `intro-poster.jpg` — the opening video.
- `src/` and `build.mjs` — the source the page is built from.

## Testing on your devices

Turn on GitHub Pages (Settings → Pages → Deploy from a branch → this branch, `/ (root)`). The site will be at `https://carljoshuancube.github.io/alumni/`.

To test locally, serve the folder rather than double-clicking the file, so the images and video load:

```
npx serve .
```

## Rebuilding after edits

Edit `src/app.js` (school data is the `S` array near the top), then:

```
npm install esbuild tailwindcss react react-dom
node build.mjs
cp dist/index.html index.html
```

`build.mjs` expects these packages under `/opt/npm-tools/node_modules`; change the paths at the top of the file to your own `node_modules` if needed.

## Notes

- Roll Call counts, stat-pill figures and news items are illustrative samples.
- Roll Call entries and tour requests are kept in the visitor's own browser; WhatsApp to +263 77 428 0811 is the official record.
- The "Save JPEG" button uses the Claude artifact viewer. On GitHub Pages, press and hold the card image to save it.
