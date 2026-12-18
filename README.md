<p align="center"><img src="static/images/sli_logo.png" alt="SLI – Sparse Latent Intervention" width="360"></p>

# Project page: Which Features Matter? Sparse Latent Intervention (SLI)

A static project page for the ICLR 2027 paper. It needs no build step: plain HTML, CSS and JS. Fonts (Google Fonts) and the maths renderer (KaTeX) load from CDNs.

```
website/
├── index.html              # the page
├── .nojekyll               # tells GitHub Pages to serve files as they are
└── static/
    ├── css/style.css       # styles: light/dark theme, cards, figures, chart
    ├── js/main.js          # theme toggle, scroll reveal, baseline chart, lightbox, BibTeX copy
    ├── js/sli-demo.js      # the animated, clickable method figure (toy model + data inline)
    ├── js/fidelity-charts.js + fidelity-data.js   # the Fidelity charts (paper Fig. 2), drawn in the page
    └── images/             # paper figures rendered to PNG, plus the logo files:
        ├── sli_logo.png        #   official logo (full, with wordmark)
        ├── sli_mark.svg        #   vector mark (no text); also inlined in the nav and footer
        ├── favicon.svg / favicon-32.png / apple-touch-icon.png
        └── og_card.png         #   1200×630 social preview card
```

## Preview locally

```bash
cd website
python3 -m http.server 8000
# then open http://localhost:8000
```

## Publish on GitHub Pages

**Option A: a dedicated repository (cleanest URL)**

```bash
cp -r website ~/sli-project-page && cd ~/sli-project-page
git init && git add . && git commit -m "Project page"
git branch -M main
git remote add origin git@github.com:<user>/<repo>.git
git push -u origin main
```

Then, on GitHub, open **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save.
The site appears at `https://<user>.github.io/<repo>/`. If the repository is named `<user>.github.io`, it appears at `https://<user>.github.io/`.

**Option B: inside the code repository.** Rename `website/` to `docs/`, push it, and choose `main` and `/docs` in **Settings → Pages**.

## Before making it public

- **Paper button**: links to the OpenReview forum page (`https://openreview.net/forum?id=qEHg8aiG2l`).
- **Code link**: when the code is public, add a button next to "Paper", e.g. `<a class="btn" href="https://github.com/...">Code</a>`.
- **Social preview**: once the URL is known, make `og:image` absolute and add `og:url` / `<link rel="canonical">`.

## Logo

The nav and footer inline the mark as SVG, so its dark dots switch to a light grey in dark mode (`--logo-ink` in `style.css`). The mark was redrawn from `sli_logo.png` and matches it to within a few pixels.

## Method animation

The method section shows an animated, clickable figure (`static/js/sli-demo.js`) instead of Fig. 1. It runs SLI on a toy problem: 24 SAE features, a small nonlinear tail model with one redundant and one complementary pair, and three values of λ_z. The gate trajectories are a real hard-concrete optimisation (Adam, 750 steps, all gates start open), computed offline:

```bash
python tools/sli_demo_export.py      # needs torch; writes sli_demo_data.json
```

Paste the JSON over the `var D = {...}` object near the top of `sli-demo.js`. The toy tail model in `logit()` must match `tools/sli_demo_toy.py`.

## Fidelity charts

The Fidelity section draws paper Fig. 2 natively (`static/js/fidelity-charts.js`) from `static/js/fidelity-data.js`. To regenerate the data from the result files, run from the repository root:

```bash
python website/tools/export_fidelity_data.py
```

## Programme charts

The Biology section draws paper Fig. 3 natively (`static/js/programmes-charts.js`) from `static/js/programmes-data.js`: latent selection counts, mean Shapley values, per-endotype frequencies, χ² p-values and top-activating genes. To regenerate the data, run from the repository root:

```bash
python website/tools/export_programmes_data.py
```

## CpGPT charts

The CpGPT section draws paper Fig. 15 natively (`static/js/cpgpt-charts.js`) from `static/js/cpgpt-data.js`. The exporter reuses the loaders and the frequency-matched null of `case_studies/cpgpt_altumage/rebuttal/paper_figure.py`. Run it from the repository root, in the project environment:

```bash
python website/tools/export_cpgpt_data.py
```

The interactive "Comparison with baselines" chart reads its numbers from the `DATA` object in `static/js/main.js` (Table 1, Fig. 2d, Appendix A.18 and Table 15). Update them there if the paper's numbers change.
