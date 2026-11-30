# The Doris Duke Constellation

An interactive visual story of the Doris Duke Foundation's collaborative funding partners, 2010–2026.

- `index.html` — the visualization (one self-contained file, D3.js from cdnjs)
- `how-claude-built-this.html` — tools, key prompts, verification and AI statement
- `data/ddf_network.json` — the dataset, with a source link for every program
- `data/verify.js` — recomputes every number in the story (`node data/verify.js`)
- `data/verified_figures.json` — output of the check above
- `src/index.template.html` + `build.js` — source of `index.html` (`node build.js` re-verifies the data and rebuilds)

## Publish on GitHub Pages

1. On github.com, create a new **public** repository (for example `ddf-constellation`).
2. Click **Add file → Upload files**, drag in everything from this folder (keep the `data` and `src` folders), and click **Commit changes**.
3. Go to **Settings → Pages**. Under *Build and deployment*, set **Source: Deploy from a branch**, **Branch: main**, folder **/ (root)**, then **Save**.
4. After a minute or two the page shows your link: `https://<your-username>.github.io/ddf-constellation/`.
5. Open the link on your computer and phone to confirm it loads.

## Data notes

Compiled November 2026 from public announcements. Program totals are whole-program figures shared by all funders. Individual contributions appear only where a source states them. Endowments come from Wikipedia's list of wealthiest charitable foundations (7 of 51 partners). Missing figures are left blank, never estimated.
