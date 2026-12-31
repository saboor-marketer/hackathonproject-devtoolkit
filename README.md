<div align="center">

# ⚡ DevToolkit

### One Toolkit. Every Developer's Need.

**An all-in-one, privacy-first developer utility platform — format, convert, generate, encode, and optimize with eight polished tools in one fast workspace.**

[![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7.3-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![React Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![Tools](https://img.shields.io/badge/developer_tools-8-8B5CF6)](#-the-toolkit)
[![Processing](https://img.shields.io/badge/processing-100%25%20client--side-10B981)](#-privacy--security)
[![Backend](https://img.shields.io/badge/backend-none-2563EB)](#-privacy--security)

[**Live development**](#-getting-started) · [**The Toolkit**](#-the-toolkit) · [**Architecture**](#-project-structure) · [**Add a Tool**](#-adding-a-new-tool)

</div>

---

## 📖 About

**DevToolkit** is a premium SaaS-style developer toolbox built for developers, programmers, students, and freelancers. It consolidates the everyday utilities you constantly switch tabs for — JSON formatting, IDs, passwords, encoding, QR codes, timestamps, and minification — into a single consistent, keyboard-friendly workspace.

Every tool runs **entirely in your browser**. There is no account, no server-side processing, and no tracking of your input. Favorites and theme preference are persisted locally.

The interface follows a deliberate design system: a dark-navy canvas (`#101827`), electric blue (`#2563EB`) and purple (`#8B5CF6`) accents, Inter for interface type, JetBrains Mono for code, rounded cards, soft gradients, and subtle motion. A complete **light theme** is included as well.

---

## ✨ Highlights

- 🏠 **Marketing-grade homepage** — hero with live tool search, product preview mock, animated stats, popular tools, the full filterable catalog, benefits, and CTA.
- 🧰 **Eight fully working utilities**, each on its own dedicated route with a shared workspace shell.
- 🔎 **Search + category filtering** shared between the homepage and the directory, synced to the URL (`?q=`, `?category=`).
- ❤️ **Favorites** — heart any tool from a card or its workspace; persisted in `localStorage`, reflected in the header badge and the Favorites page.
- 🌗 **Dark / light theme** — animated toggle, persisted, with a pre-paint script to prevent a flash of the wrong theme.
- 📱 **Fully responsive** — four-column desktop dashboard → two-column tablet → single-column, touch-friendly mobile with an animated slide-down menu.
- 🔔 **Toast notification system** for copy/success/error/info feedback.
- ♿ **Accessibility-minded** — semantic landmarks, labels/ARIA on controls and icon buttons, focus rings, keyboard shortcuts, and `prefers-reduced-motion` support.
- 📦 **Single-file production build** via `vite-plugin-singlefile` — `dist/index.html` is fully self-contained and easy to host or open.

---

## 🧰 The Toolkit

| Tool | Route | Category | What it does |
| --- | --- | --- | --- |
| **JSON Formatter & Validator** | [`/#/tools/json-formatter`](http://localhost:5173/#/tools/json-formatter) | Formatters | Beautify with 2/4-space or tab indentation, minify, live validation with exact line & column errors, JSON syntax highlighting, copy/download, `Ctrl/⌘ + Enter`. |
| **UUID Generator** | [`/#/tools/uuid-generator`](http://localhost:5173/#/tools/uuid-generator) | Generators | Cryptographically secure RFC 4122 **v4** UUIDs in batches of 1–100, uppercase & hyphen options, per-item / copy-all, and `.txt` export. |
| **Password Generator** | [`/#/tools/password-generator`](http://localhost:5173/#/tools/password-generator) | Generators | Length 8–64, character-set & ambiguous-character rules, unbiased crypto randomness, entropy bits, strength meter, estimated crack time, and session history. |
| **URL Encoder / Decoder** | [`/#/tools/url-encoder`](http://localhost:5173/#/tools/url-encoder) | Encoders | Instant `encodeURIComponent` / `decodeURIComponent`, optional `+`→space handling, swap, and a query-parameter inspector table. |
| **Base64 Encoder / Decoder** | [`/#/tools/base64`](http://localhost:5173/#/tools/base64) | Encoders | UTF-8 safe Base64 conversion (correct accents, CJK & emoji), plus a URL-safe (`-`/`_`, no padding) alphabet mode. |
| **QR Code Generator** | [`/#/tools/qr-code`](http://localhost:5173/#/tools/qr-code) | Generators | Real QR rendering for URLs/text/Wi-Fi; size, margin, error-correction and foreground/background controls; **PNG & SVG download** and image copy. |
| **Timestamp Converter** | [`/#/tools/timestamp`](http://localhost:5173/#/tools/timestamp) | Converters | Live ticking epoch clock (s/ms/local time); timestamp → local/UTC/ISO/relative date; date-time picker → seconds & milliseconds. |
| **HTML / CSS / JavaScript Minifier** | [`/#/tools/minifier`](http://localhost:5173/#/tools/minifier) | Formatters | Removes comments, collapses whitespace and tightens punctuation for HTML/CSS/JS with live original-vs-minified size and reduction stats; copy/download. |

> Each utility is an isolated module in [`src/tools/`](./src/tools/) and is registered declaratively. The minification engine lives separately in [`src/tools/minifiers.ts`](./src/tools/minifiers.ts), so advanced/parser-grade transforms can be developed and tested independently later.

---

## 🛠️ Tech Stack

| Concern | Technology |
| --- | --- |
| UI library | **React 19** (function components + Hooks) |
| Language | **TypeScript 5.9** (strict mode) |
| Build tool | **Vite 7** |
| Styling | **Tailwind CSS v4** (`@tailwindcss/vite`) with design tokens in CSS variables |
| Routing | **React Router v7** — `HashRouter` (static-host & `file://` safe) |
| Icons | **lucide-react** |
| QR codes | **qrcode** (+ `@types/qrcode`) |
| Class utilities | **clsx** + **tailwind-merge** (`src/utils/cn.ts`) |
| Output | `vite-plugin-singlefile` — inlines JS/CSS into one `dist/index.html` |

No global state library, no data-fetching layer, and no backend — React Context plus `localStorage` are enough.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js `20.19+`** (Vite 7 requires `^20.19.0 || >=22.12.0`; Node 22 LTS recommended)
- npm (or any package manager compatible with the lockfile)

### Install & run

```bash
# 1. Install dependencies
npm install

# 2. Start the Vite dev server
#    → http://localhost:5173
npm run dev
```

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server with HMR at `http://localhost:5173`. |
| `npm run build` | Type-strip and bundle with Vite; emits a self-contained **`dist/index.html`**. |
| `npm run preview` | Serve the production build locally at `http://localhost:4173`. |
| `npx tsc --noEmit` | Run the strict TypeScript type-checker (the Vite build itself uses esbuild). |

### Production build

```bash
npm run build
npm run preview   # optional: verify the production bundle
```

The build output is a single `dist/index.html` (~148 KB gzipped) with all JS and CSS inlined — deploy that one file to any static host, or serve the `dist/` folder.

---

## 🗂️ Project Structure

```text
.
├── index.html                  # HTML shell, Inter/JetBrains Mono fonts, no-flash theme script, SVG favicon
├── package.json
├── tsconfig.json               # strict + "@/*" → src/* path alias
├── vite.config.ts              # React + Tailwind v4 + single-file plugin; "@" → ./src
└── src/
    ├── main.tsx                # React entry — mounts <App />
    ├── App.tsx                 # AppProvider + HashRouter routes
    ├── index.css               # Tailwind v4 import, @theme tokens, CSS variables, base/component styles
    │
    ├── data/
    │   └── tools.ts            # ★ Single source of truth: tool metadata, categories, searchTools()
    │
    ├── context/
    │   └── AppContext.tsx      # AppProvider + useApp(): theme, favorites, notify() toasts
    │
    ├── hooks/
    │   └── useLocalStorage.ts  # JSON-serialized, SSR-safe-ish localStorage state
    │
    ├── utils/
    │   ├── cn.ts               # clsx() + tailwind-merge class helper
    │   └── download.ts         # Client-side text/file download helper
    │
    ├── components/
    │   ├── layout/
    │   │   ├── Header.tsx      # Sticky nav, active states, theme toggle, favorites badge, mobile menu
    │   │   ├── Footer.tsx      # Brand, navigation/tool/category links, copyright
    │   │   └── Layout.tsx      # <Header/> + <Outlet/> + <Footer/> and ambient background
    │   ├── ui/
    │   │   ├── Button.tsx      # <Button/> + buttonClass() (primary/secondary/outline/ghost/danger/white)
    │   │   ├── Panel.tsx       # <Panel/>, <PanelHeader/>, <PanelBody/>
    │   │   ├── controls.tsx    # IconButton, Field, Toggle, SegmentedControl, Select, SliderRow
    │   │   ├── CodeEditor.tsx  # Mono <textarea> with a scroll-synced line-number gutter
    │   │   ├── CodeOutput.tsx  # Read-only code surface + safe JSON syntax highlighter
    │   │   ├── CopyButton.tsx  # Clipboard copy (legacy fallback) + success state + toast
    │   │   └── Reveal.tsx      # IntersectionObserver reveal wrapper + <CountUp/>
    │   ├── tools/
    │   │   ├── ToolCard.tsx    # Catalog card (accent icon, category chip, heart, stretched link)
    │   │   ├── ToolShell.tsx   # Workspace frame: breadcrumb, header, favorite, related tools
    │   │   └── FavoriteButton.tsx
    │   └── home/
    │       └── HeroPreview.tsx # Pure CSS/JSX product-window mock with floating badges
    │
    ├── pages/
    │   ├── Home.tsx            # Hero + search + preview + stats + Popular + All Tools + Why + CTA
    │   ├── ToolsDirectory.tsx  # Search input + category chips + results/empty state (?q=&category=)
    │   ├── ToolRoute.tsx       # Resolves :toolId → <ToolShell> + registered tool component
    │   ├── Favorites.tsx       # Saved-tool grid / empty state
    │   ├── About.tsx           # Story, commitments, values, tech stack, full tool index
    │   └── NotFound.tsx        # Branded 404
    │
    └── tools/                  # ★ One isolated workspace module per utility
        ├── registry.tsx        # TOOL_COMPONENTS: tool id → React component
        ├── JsonFormatter.tsx
        ├── UuidGenerator.tsx
        ├── PasswordGenerator.tsx
        ├── UrlCodec.tsx
        ├── Base64Codec.tsx
        ├── QrGenerator.tsx
        ├── TimestampConverter.tsx
        ├── Minifier.tsx
        └── minifiers.ts        # Pure HTML/CSS/JS minification + byte-size helpers
```

---

## 🧭 Routing

Routing uses **`HashRouter`**, so every route is prefixed with `#` and works on static hosts, CDNs, and even when opening the built file directly — no server rewrite rules required.

| Hash path | Page |
| --- | --- |
| `#/` | Home |
| `#/tools` | All Tools directory |
| `#/tools?q=json` | Directory pre-filtered by search |
| `#/tools?category=Encoders` | Directory filtered by category (`Formatters` · `Generators` · `Encoders` · `Converters`) |
| `#/tools/:toolId` | Dedicated workspace for a registered tool id |
| `#/favorites` | Favorites |
| `#/about` | About |
| anything else | Branded 404 |

The header/footer navigation, homepage search, category chips, and footer links all drive these routes.

---

## 🎨 Design System & Theming

Design tokens are defined in [`src/index.css`](./src/index.css):

- **Brand** — electric blue `#2563EB` (scale `brand-50…900`)
- **Accent** — purple `#8B5CF6` (scale `accent-50…700`)
- **Surfaces & text** — semantic CSS variables mapped through Tailwind v4's `@theme inline`: `app` (`#101827`), `app-deep`, `surface`, `surface-2`, `surface-3`, `line` / `line-strong`, `heading`, `ink`, `muted`, `faint`, `link`, `field`, and `header`.
- **Typography** — `Inter` for `font-sans`, `JetBrains Mono` for `font-mono` (loaded in `index.html`).
- **Motion** — custom keyframes/utilities (`fade-up`, `scale-in`, `toast-in`, `pop`, `float`, `pulse-soft`, `shimmer`) with a `prefers-reduced-motion` kill-switch.

**Theme switching** is managed by `AppProvider` and persisted under `devtoolkit:theme`. [`index.html`](./index.html) contains a tiny render-blocking script that applies the saved `.dark` / `.light` class before first paint. Use the sun/moon button in the header, or `useApp().toggleTheme` programmatically.

### Persisted data

| `localStorage` key | Shape | Example |
| --- | --- | --- |
| `devtoolkit:theme` | `"dark"` \| `"light"` (JSON string) | `"dark"` |
| `devtoolkit:favorites` | JSON array of tool ids | `["json-formatter", "qr-code"]` |

---

## 🏗️ Architecture Notes

- **Registry-driven catalog.** [`src/data/tools.ts`](./src/data/tools.ts) is the single source of truth: each tool declares `id`, `name`, `tagline`, long `description`, `category`, `icon` (a `lucide-react` component), per-tool `accent` color, optional `popular` flag, and search `keywords`. The homepage grids, directory, footer links, search, category counts, breadcrumbs, and related-tools all render from this registry.
- **Declarative tool wiring.** [`src/tools/registry.tsx`](./src/tools/registry.tsx) maps each id to its isolated workspace component. [`ToolRoute.tsx`](./src/pages/ToolRoute.tsx) looks up both the metadata and component, wraps them in the shared [`ToolShell`](./src/components/tools/ToolShell.tsx), and renders the branded 404 for unknown ids.
- **Reusable UI layer.** Buttons, panels, form controls, code editor, output panel, copy button, reveal animations, tool cards, and toasts are shared — individual tools only implement their domain logic and layout.
- **Context for cross-cutting state.** [`AppContext.tsx`](./src/context/AppContext.tsx) exposes `{ theme, toggleTheme, favorites, toggleFavorite, isFavorite, notify }` via `useApp()`, and renders the toast viewport.
- **Client-side utilities.** Clipboard helper with a legacy `execCommand` fallback ([`CopyButton.tsx`](./src/components/ui/CopyButton.tsx)); downloads via Blob URLs ([`download.ts`](./src/utils/download.ts)); UUID generation uses `crypto.randomUUID()` with a `getRandomValues` RFC-4122 fallback; password randomness uses rejection-sampled `crypto.getRandomValues`.

---

## ➕ Adding a New Tool

The architecture is intentionally modular so a feature can be built and tested in its own file without touching the shell.

1. **Create the workspace component** — add `src/tools/MyTool.tsx` with a default-exported React component. Compose the shared primitives (`Panel`, `PanelHeader`, `PanelBody`, `CodeEditor`, `CodeOutput`, `Button`, `Field`, `Toggle`, etc.) and call `useApp()` for toasts.

2. **Declare its metadata** — append an entry to the `TOOLS` array in [`src/data/tools.ts`](./src/data/tools.ts):

   ```ts
   {
     id: "my-tool",                 // becomes /#/tools/my-tool
     name: "My Awesome Tool",
     tagline: "One-line card description.",
     description: "Longer workspace description shown in the header.",
     category: "Generators",        // existing category, or extend ToolCategory
     icon: Wand2,                   // any lucide-react icon
     accent: "#2563EB",             // per-tool brand color
     popular: false,
     keywords: ["my", "tool", "search-terms"],
   }
   ```

3. **Register the component** in [`src/tools/registry.tsx`](./src/tools/registry.tsx):

   ```ts
   import MyTool from "./MyTool";
   export const TOOL_COMPONENTS: Record<string, ComponentType> = {
     // ...existing tools
     "my-tool": MyTool,
   };
   ```

4. **(Optional) Add a category** — extend the `ToolCategory` union and `CATEGORY_FILTERS` array in [`src/data/tools.ts`](./src/data/tools.ts).

That's it. The tool automatically gets a dedicated route, a catalog card, search and category-filter inclusion, a favorites heart, breadcrumbs, related-tools placement, and — when flagged `popular` — a homepage Popular card and a footer link. No router or navigation edits are required.

---

## 🔒 Privacy & Security

- **No backend and no accounts.** Tool input, generated passwords, and QR content never leave the browser.
- **Local-only persistence** for theme and favorites via `localStorage`.
- **Web Crypto** powers UUIDs and passwords; QR codes are generated locally by the [`qrcode`](https://www.npmjs.com/package/qrcode) library.
- Clipboard access uses the async Clipboard API with a synchronous fallback for non-secure contexts.
- Third-party assets are limited to the Google Fonts stylesheet; all application code and libraries are bundled.

> Passwords generated during a session are held in component state only (the optional "session history" disappears on refresh) and are never written to storage.

---

## ✅ Quality & Verification

- `npx tsc --noEmit` passes under the project's **strict** TypeScript configuration (`noUnusedLocals`, `noUnusedParameters`).
- `npm run build` completes successfully and emits the single inlined `dist/index.html`.
- The application was exercised end-to-end in a headless Chromium browser: homepage/directory rendering, category filtering, URL-synced search, favorites write → header badge → Favorites page, dark/light switching, the mobile menu, and all eight tool flows (JSON format/validate, bulk UUIDs, password generation & strength, URL/Base64 round-trips, QR PNG data-URL, timestamp conversion, and HTML/CSS/JS minification stats) — with **zero console/page errors**.

There is no committed test-runner script; use `npx tsc --noEmit` for static checking and `npm run dev` / `npm run preview` for manual verification.

---

## 🌐 Browser Support

Modern evergreen browsers (latest Chrome, Edge, Firefox, and Safari). The app requires JavaScript and works best in a secure context (`https://` or `localhost`) for the full Clipboard and Web Crypto feature set; fallbacks are provided where possible.

---

## 📄 License

This repository contains the **DevToolkit** initial build. It is provided as-is for the DevToolkit project; add a `LICENSE` file if you intend to distribute it under a specific open-source license.

Built with ❤️ for developers using **React · TypeScript · Vite · Tailwind CSS · React Router · lucide-react · qrcode**.
