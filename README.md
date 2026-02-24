# Wasfati React Recipe App

This project implements the Wasfati recipe website using React, Vite and TypeScript. It is a frontend project based on the module **Développement Web Frontend (ReactJs)**.

## Features
- Display a grid of recipe cards taken from `src/data/data.json`.
- Search functionality filtering by title, description or ingredients after typing at least 3 characters.
- Dynamic route `/recette/:slug` that shows recipe details.
- 404 page for nonexistent pages or recipes.
- Responsive layout intended for 325px to 1440px widths.

## Project Structure
```
src/
  components/        # reusable UI components
  data/              # JSON data file
  hooks/             # custom hooks (useRecipes)
  pages/             # page components (Home, RecipeDetail, NotFound)
  types.ts           # TypeScript type definitions
  App.tsx
  index.tsx
  index.css
```

## Setup
You will need **Node.js (v18+)** and **npm** installed to run the project.

```bash
# install dependencies
npm install

# development server
npm run dev

# build for production
npm run build

# preview production build
npm run preview
```

> The repository intentionally excludes `node_modules/`.

## Data
The file `src/data/data.json` contains 35 recipes in the structure required by the TP instructions.

## Development Notes
- Search only triggers when the query is at least 3 characters long.
- Slug is derived from recipe title (`encodeURIComponent`) for routing.
- A simple custom hook `useRecipes` loads the static data.

## Deliverable
Compress the project (excluding `node_modules/`) as `NOM_Prenom_Wasfati.zip` when submitting.

---
Good luck with your TP! Feel free to extend styles or components to match the provided `.mhtml` templates more precisely.