# Client — React + Vite Frontend

A frontend web application built with React 19 and Vite 7. The project is set up for fast development with hot module replacement, Tailwind CSS for styling, and React Router for navigation.

---

## What's Inside

This project uses the following core technologies:

- **React 19** — UI library for building component-based interfaces
- **Vite 7** — build tool and dev server with fast HMR (Hot Module Replacement)
- **Tailwind CSS v4** — utility-first CSS framework, integrated directly via the Vite plugin
- **React Router DOM v7** — for handling client-side routing and navigation
- **Lucide React** — icon library used within the UI components
- **ESLint** — for code linting, configured with React-specific rules

---

## Getting Started

### Prerequisites

Make sure you have **Node.js** installed on your machine before running anything.

### Install Dependencies

```bash
npm install
```

### Run the Development Server

```bash
npm run dev
```

This starts the local dev server with HMR enabled. Open your browser and go to `http://localhost:5173` (Vite's default port).

### Build for Production

```bash
npm run build
```

The production-ready files will be output to the `dist/` folder.

### Preview the Production Build

```bash
npm run preview
```

Use this to locally preview what the production build looks like before deploying.

### Run the Linter

```bash
npm run lint
```

---

## Project Structure

```
client/
├── index.html          # Entry HTML file, loads the React app
├── src/
│   └── main.jsx        # App entry point, mounted to #root in index.html
├── vite.config.js      # Vite config — sets up React and Tailwind plugins
├── eslint.config.js    # ESLint config — rules for JS/JSX files
├── package.json        # Project metadata and scripts
└── .gitignore          # Files and folders excluded from git
```

---

## Configuration Notes

**Vite** is configured with two plugins — `@vitejs/plugin-react` for React support (Babel/Fast Refresh) and `@tailwindcss/vite` for Tailwind CSS processing. No separate PostCSS config is needed since Tailwind is handled at the Vite plugin level.

**ESLint** is set up for modern flat config format. It covers all `.js` and `.jsx` files, with rules from `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh` included. One custom rule is active: unused variables throw an error unless their name starts with a capital letter or underscore.

**Tailwind CSS v4** is used here, which works differently from v3 — there is no `tailwind.config.js` file needed. Configuration is handled through CSS or the Vite plugin directly.

---

## Dependencies Overview

| Package | Purpose |
|---|---|
| `react` + `react-dom` | Core React library |
| `react-router-dom` | Client-side routing |
| `lucide-react` | Icon components |
| `tailwindcss` | Utility CSS framework |
| `vite` | Dev server and bundler |
| `@vitejs/plugin-react` | React support in Vite |
| `eslint` + plugins | Code linting |

---

## Notes

- The `dist/` folder is git-ignored and gets generated fresh on every build.
- `node_modules/` is also ignored — always run `npm install` after cloning.
- The app entry point is `src/main.jsx`, which mounts the React tree into the `<div id="root">` element in `index.html`.
