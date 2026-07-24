# The Bharat Growth Times - Cloudflare Deployment & Architecture

This repository contains **The Bharat Growth Times** (Sudarshan AI Labs Edition), a web application built as an interactive 8-page digital newspaper edition.

## 🚀 Cloudflare Setup & Requirements

### Key Files Created
- `package.json` - Node dependencies and scripts (`npm run build`, `npm run dev`, `npm run deploy`).
- `wrangler.jsonc` - Modern Cloudflare Workers JSONC configuration schema with Static Assets binding (`./public`).
- `src/index.js` - Cloudflare Workers Edge Request Handler adding security headers, caching policies, and static asset serving.
- `public/` - Public assets directory containing build artifacts (`index.html`, `_headers`, `_redirects`, `_routes.json`).
- `scripts/build.js` - Automated build script syncs `NEWSPAPER-Sudarshan-Newspaper-Edition-The-Bharat-Growth-Times.html` into `public/index.html`.
- `.dev.vars` - Local secrets and environment configuration for `wrangler dev`.
- `.gitignore` - Standard git ignore configuration ignoring `.wrangler`, `node_modules`, and temporary build outputs.

## 🛠️ How to Develop & Deploy

### 1. Install Dependencies
```bash
npm install
```

### 2. Build Assets
```bash
npm run build
```

### 3. Local Development (Cloudflare Edge Simulation)
```bash
npm run dev
```

### 4. Deploy to Cloudflare Network
```bash
npm run deploy
```
