# Swatch — colour palette generator

![Swatch at work: generating palettes, keeping a colour harmony, and the CSS variables block updating](docs/preview.gif)

A palette tool: generate five colours, lock the ones you like, copy any hex, and copy the whole palette as CSS custom properties.

**Live demo:** https://sabernasser-stack.github.io/swatch/

**This is a self-built demo.** Everything runs in the browser and no colours are saved anywhere.

## What it demonstrates

- Palette generated in HSL and converted to hex in plain JavaScript.
- Optional harmony mode keeps the five colours related; unlocked swatches re-roll while locked ones stay.
- Automatic label contrast per swatch, light or dark depending on the colour.
- Copy to clipboard for a single hex and for the CSS variables block, with a toast confirmation.
- Space bar regenerates, and a dark preview toggle checks a palette on a dark background.

## Tech

Plain HTML, CSS and JavaScript. Google Fonts is the only external request.

## Run it

Open `index.html`, or serve the folder with `python3 -m http.server 8080`.

## Structure

```
index.html
css/styles.css
js/app.js
```

## Author

**Eng Saber** — front-end developer and UI designer.

- Mostaql: https://mostaql.com/u/sabernasser
- Fiverr: https://www.fiverr.com/saber_nasser
- Freelancer: https://www.freelancer.com/u/sabernasser
- LinkedIn: https://www.linkedin.com/in/saber-nasser-b3685740b
