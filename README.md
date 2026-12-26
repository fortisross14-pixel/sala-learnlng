# Sala: learn to look

A playable art history course, from Gothic to Impressionism. Ten salas, each with a map, a technique room, a timeline, painters, a masterpiece to explore and a final test that opens the next one.

Play it: https://fortisross14-pixel.github.io/sala-learnlng/

## Run it locally

It is a static site with no build step:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Files

- `index.html`: the engine and the styles
- `journey.js`, `rooms.js`, `salas*.js`: the works, rooms and questions
- `more*.js`: the "Learn more" texts
- `land.js`: the map outlines
- `sw.js`, `manifest.webmanifest`, `icons/`, `fonts/`: the installable app and its offline copy
- `img/`, `lay/`, `thumbs*.json`, `sizes.js`: paintings, technique stages, small pictures and picture sizes

It installs as an app from the browser and works offline. Paintings opened with no connection appear softer until they have been downloaded once.

Progress is saved in the browser. Every push to `main` updates the site.
