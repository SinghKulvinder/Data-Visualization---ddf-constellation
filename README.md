# The Doris Duke Constellation

An interactive visual story of the Doris Duke Foundation's collaborative funding partners, 2010–2026.

- `index.html` — the visualization (one self-contained file, D3.js from cdnjs)
- `how-claude-built-this.html` — tools, key prompts, verification and AI statement
- `data/ddf_network.json` — the dataset, with a source link for every program
- `data/verify.js` — recomputes every number in the story (`node data/verify.js`)
- `data/verified_figures.json` — output of the check above
- `src/index.template.html` + `build.js` — source of `index.html` (`node build.js` re-verifies the data and rebuilds)

## Live site

- Visualization: https://singhkulvinder.github.io/Data-Visualization---ddf-constellation/
- How Claude built this: https://singhkulvinder.github.io/Data-Visualization---ddf-constellation/how-claude-built-this.html

## Data notes

Compiled November 2026 from public announcements. Program totals are whole-program figures shared by all funders. Individual contributions appear only where a source states them. Endowments come from Wikipedia's list of wealthiest charitable foundations (7 of 51 partners). Missing figures are left blank, never estimated.
