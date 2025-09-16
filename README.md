# Nuxt Game Inventory

Drag-and-drop game inventory UI built with **Nuxt 3**, **Vue 3 (Composition API + TS)**, and **Tailwind CSS**.  
Designed as a FiveM/GTA-style inventory demo with grid slots, item cards, and a modular layout that’s easy to theme or integrate with a backend/NUI.

<!-- Optional badges (keep or remove) -->
![Nuxt](https://img.shields.io/badge/Nuxt-3-00DC82)
![Vue](https://img.shields.io/badge/Vue-3-42b883)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-38bdf8)
![License](https://img.shields.io/badge/License-MIT-informational)

---

## Features

- **Nuxt 3 + Vue 3** (Composition API, TypeScript-friendly)
- **Grid/slot layout** for inventory & containers (stash/backpack/etc.)
- **Drag & drop** item movement (via `vue-draggable-plus`)
- **Composable state** (`useInventory`) for items, containers, and computed totals
- **Responsive & themable** with Tailwind CSS
- **Clean, componentized UI** (Layout, Header, Grid, ItemCard)
- **Room for FiveM NUI integration** via `window.postMessage` or fetch bridges

---

## Tech Stack

- **Framework:** Nuxt 3 / Vite
- **UI:** Vue 3, Tailwind CSS
- **DnD:** `vue-draggable-plus`
- **Langs/Tooling:** TypeScript (optional), ESLint/Prettier (optional)

---

## MIT License

Copyright (c) 2025 Petera Major
---

## Quick Start

> Requires **Node 18+**. Use **pnpm** (recommended) or **npm**/**yarn**.

```bash
# 1) Clone
git clone https://github.com/petera-major/Nuxt-gameinventory.git
cd Nuxt-gameinventory

# 2) Install deps
pnpm install
# or
npm install

# 3) Dev server
pnpm dev
# or
npm run dev

# 4) Production build & preview
pnpm build && pnpm preview
# or
npm run build && npm run preview

# bun
bun run preview
```

