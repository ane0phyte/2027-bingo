# 🎯 2027 World Predictions Bingo

An interactive **2027 World Predictions Bingo Card Builder & Live Tracker** inspired by the *Moonshots Podcast*, **AI 2027** (`ai-2027.com`), **The Fourth Turning** (Neil Howe), prediction markets (*Polymarket* / *Metaculus*), and the wild individual players who can bend the direction of the year.

**Live App (GitHub Pages):** https://ane0phyte.github.io/2027-bingo/

---

## ✨ Features

- **Curated 2027 Prediction Bank (69 sharp, non-overlapping predictions):**
  - 🤖 **AI & Compute Lockdown** — AI 2027 takeoff milestones plus private GPU ownership restrictions, open-weights bans over bio-risk, cloud compute KYC, and consumer hardware caps.
  - 🧬 **Bio, Aging & Tech Leaps** — **CMLase** age-repair enzyme human trials, 10+ year biological age reversal, AI reverse genetic engineering, DIY rejuvenation, mRNA cancer vaccines, humanoid robots, fusion, and BCIs.
  - 🌍 **Fourth Turning & World** — Big unmistakable macro/geopolitical shocks: U.S. debt panic, Taiwan blockade, 24h+ grid blackout, Federal UBI, Gold \$6,000/oz, BTC \$150K, and #WWIII scares.
  - 🎭 **Wildcard Players** — 3 punchy, distinct cards each for **Jensen Huang**, **Elon Musk**, **Sam Altman**, **Donald Trump**, **Vladimir Putin**, **Tony Robbins**, and **Joe Rogan**.
  - 🛸 **Aliens & Wild Chaos** — 6 dedicated alien/UAP cards (**Open Contact**, **Nordics**, **Mantids**, official White House disclosure, live non-human craft, lost-civilization UAP links) plus Jesus returning, rogue AI crypto tokens, billionaire bunker leaks, and simulation glitches.
- **Three Modes:**
  - **🛠️ Build Card Mode:** Browse, search, filter by theme/player/spice level, apply one-click Quick Mix presets (including `🎙️ Podcast & Wildcards`), drag-and-drop tiles to reorder, customize your center **FREE SPACE**, or add your own custom predictions.
  - **🎯 Play & Track 2027 Mode:** Stamp squares throughout 2027 with the date it happened and receipts/notes, with automatic BINGO row/column/diagonal detection + confetti!
  - **👥 Group Arena (Multiplayer Mode):** Paste friends' share links (or add demo friends), track live standings on a leaderboard with mini 5×5 heatmaps, stamp 2027 events across **every card in the group** at once, view **Most-Picked** vs. **Lone-Wolf** consensus insights, and share a single `#group=...` link for the whole crew.
- **Zero-Backend Sharing & Export:**
  - **🔗 Share Card Link:** Encodes your entire card (including custom tiles & stamps) right into a shareable URL hash.
  - **🖼️ Save PNG:** Downloads a crisp high-resolution PNG of your bingo card for group chats.
  - **🖨️ Print & JSON Backup:** Print-friendly stylesheet + JSON export/import + multi-card localStorage switcher.

## 🚀 Running Locally

No build step required! Just serve the folder with any static server:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.

## 🛠️ Adding More Predictions

Edit [`data/predictions.js`](data/predictions.js) and add new entries to the `PREDICTIONS` array—they will automatically appear in the searchable bank and filters.
