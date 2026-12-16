# Formulation Sandbox

A browser-only fictional sandbox for combining imaginary modules and exploring a toy scoring model. The score is generated from arbitrary values in `simulator.js`; it is not based on chemistry, clinical evidence, or real-world treatment outcomes. Do not use it to formulate or apply a product.

## Run locally

```sh
python3 -m http.server 4173
```

Open [http://localhost:4173](http://localhost:4173). Drag fictional modules into the vessel or add them with the buttons. The custom module builder and format selector use pretend parameters only; no real compounds, chemical formulas, concentrations, doses, or treatment instructions are provided.

The page has no backend. Scenario names and settings stay in the open page and are not uploaded or saved.

## GitHub Pages

The `.github/workflows/pages.yml` workflow deploys on pushes to `main` and on manual runs. The public site is at <https://jackbobddddd-eng.github.io/neon-bay-minimap/>.
