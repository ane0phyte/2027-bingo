# 🎯 2027 World Predictions Bingo

An interactive **2027 World Predictions Bingo Card Builder & Live Tracker** inspired by the *Moonshots Podcast*, **AI 2027** (`ai-2027.com`), **The Fourth Turning** (Neil Howe), prediction markets (*Polymarket* / *Metaculus*), and the wild individual players who can bend the direction of the year.

**Live App (GitHub Pages):** https://ane0phyte.github.io/2027-bingo/

---

## ✨ Features

- **Curated 2027 Prediction Bank (104 researched predictions):**
  - 🤖 **AI 2027** — Superhuman Coder, recursive AI R&D takeoff, DeepCent, weight theft, alignment faking, whistleblowers, and oversight committees.
  - 🚀 **Moonshots & Abundance** — *Solve Everything* Phase 1 milestones, 1-person $1B "AI CEO" companies, humanoid robots, longevity, fusion, and AI-designed drugs.
  - 🌀 **The Fourth Turning** — Neil Howe’s Crisis climax: debt/bond shocks, institutional fractures, K-shaped economy / UBI debates, Taiwan & cyber blackouts.
  - 🎭 **Key Player Subsections** — Dedicated filterable wildcard categories for **Jensen Huang (Nvidia)**, **Elon Musk**, **Sam Altman**, **Donald Trump**, **Vladimir Putin**, **Tony Robbins**, **Joe Rogan (JRE)**, and **Other Wildcards** (Xi Jinping, Dario Amodei, Demis Hassabis, Mark Zuckerberg).
  - 🛸 **Wild & Unhinged** — Alien/UAP disclosure, Jesus returning, WWIII trends, rogue AI memecoins, secret billionaire bunkers, and simulation glitches.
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
