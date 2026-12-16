# Formulation Sandbox

A browser-only fictional sandbox for combining imaginary modules and exploring a toy scoring model. The score is generated from arbitrary values in `simulator.js`; it is not based on chemistry, clinical evidence, or real-world treatment outcomes. Do not use it to formulate or apply a product.

The page also has a separate, read-only reference panel for several real topical acne ingredients and possible side effects, linked to MedlinePlus, DailyMed, and the American Academy of Dermatology. These real ingredients cannot be added to the sandbox and do not affect its score; the side-effect list is not exhaustive.

## Run locally

```sh
python3 -m http.server 4173
```

Open [http://localhost:4173](http://localhost:4173). Drag fictional modules into the vessel or add them with the buttons; modules can be repeated to make different toy combinations. The format selector uses fictional labels only; real compounds, chemical formulas, concentrations, doses, and treatment instructions are not part of the mixer.

The page has no backend. Scenario names and settings stay in the open page and are not uploaded or saved.

## GitHub Pages

The `.github/workflows/pages.yml` workflow deploys on pushes to `main` and on manual runs. The public site is at <https://jackbobddddd-eng.github.io/neon-bay-minimap/>.
