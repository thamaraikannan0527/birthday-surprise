# Something made just for you — birthday surprise site

## Quick preview (no install needed)
Open `preview/index.html` — the whole scroll experience works right away, offline,
straight from your file browser or a USB stick.

## To edit and develop further
```
cd source
npm install
npm run dev        # http://localhost:5173, live-reloads as you edit
npm run build       # rebuilds preview/ (outputs to source/dist)
```

## Add your real content — the only two things you need to touch
1. **Photos** — drop your files into `source/public/images/` using these exact names:
   - `scene-rain.jpg`, `scene-home.jpg`, `scene-bus.jpg` — already filled in with your
     3 reference images. Swap them for real photos any time by replacing the files.
   - `memory-01.jpg` through `memory-22.jpg` — the 22 memory photos. Until you add a
     file, that slot shows an elegant placeholder with the memory's number, so nothing
     ever looks broken.
2. **Words** — open `source/src/data/memories.js` and replace each `title` and
   `message`. That file is the only place you need to touch for text — nothing else
   in the code needs to change.
3. **Music (optional)** — drop an mp3 at `source/public/audio/music.mp3`. The little
   control bottom-right will play/pause it. No file yet? The button just does nothing
   until you add one — nothing breaks.

After changing anything in `source/`, run `npm run build` again so `preview/` (and
the copy you share) reflects your edits.

## What's inside
- Loading screen → Scene 1 (rain) → Scene 2 (home) → Scene 3 (journey) →
  22 memories with three breathing interludes worked in → the final chapter.
- React + Vite + GSAP (ScrollTrigger) + Lenis smooth scroll, mobile-first,
  respects `prefers-reduced-motion`, no horizontal scroll, handles mobile
  address-bar viewport changes.
