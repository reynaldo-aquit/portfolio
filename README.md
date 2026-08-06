# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
## DEPLOYMENT STEPS

This project is deployed to **GitHub Pages** using the `gh-pages` package.

### Prerequisites

- Node.js installed
- `gh-pages` available via `npx`
- Git remote set to `https://github.com/reynaldo-aquit/portfolio.git`

### Local Development

```bash
npm install       # Install dependencies
npm run dev       # Start local dev server at http://localhost:5173
```

### Deploy to GitHub Pages

Run the following command to build and publish to GitHub Pages:

```bash
npm run build && npx gh-pages -d dist
```

This will:
1. **Build** the production bundle into `dist/` using Vite
2. **Publish** the `dist/` folder to the `gh-pages` branch on GitHub

### Live URL

🌐 [https://reynaldo-aquit.github.io/portfolio/](https://reynaldo-aquit.github.io/portfolio/)

### GitHub Pages Configuration

In your GitHub repo, go to **Settings → Pages** and ensure:
- **Source**: `Deploy from a branch`
- **Branch**: `gh-pages` → `/ (root)`

### Notes

- The `base` in `vite.config.ts` is set to `/portfolio/` to match the GitHub Pages subpath.
- The `homepage` field in `package.json` is set to `https://reynaldo-aquit.github.io/portfolio`.
