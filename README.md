# Vice Coast

A responsive, neon-coastal city map with optional browser geolocation. It uses Leaflet and OpenStreetMap tiles, given a night treatment in the browser.

The optional [Skin Lab](https://jackbobddddd-eng.github.io/neon-bay-minimap/skin-lab.html) page is a browser-only educational illustration of acne-related skin factors. It does not parse formulas, model compounds, or predict safety, efficacy, or cure outcomes.

## Run locally

Serve the repository root over HTTP:

```sh
python3 -m http.server 4173
```

Open [http://localhost:4173](http://localhost:4173). Geolocation is requested only after selecting **Find my location**. Browsers allow location on `localhost` and HTTPS pages; a plain HTTP deployment on another host may block it.

Coordinates are held in page memory only and are not saved or sent to this site's server. When you center the map on your position, OpenStreetMap's tile service can infer the approximate area from the map tiles requested. Leaflet, OpenStreetMap and Google Fonts are loaded from their respective providers.

## GitHub Pages

The workflow in `.github/workflows/pages.yml` deploys the site on pushes to `main` and on manual runs. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The first successful workflow run publishes the site at `https://<owner>.github.io/<repository>/`.
