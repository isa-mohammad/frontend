# Vite + React + TypeScript Project Initialization

This guide outlines the steps to initialize a modern React project using Vite, TypeScript, and the core stack used in this repository.

## 1. Create the Project
Run the following command to create a new Vite project:
```bash
npx create-vite@latest frontend --template react-ts
```

## 2. Install Core Dependencies
Navigate to the project directory and install the essential libraries for routing, state management, data fetching, and styling:

```bash
cd frontend
npm install react-router-dom zustand @tanstack/react-query axios lucide-react clsx tailwind-merge
```

## 3. Install and Configure Tailwind CSS (v4)
Tailwind CSS v4 is integrated directly with Vite.

### Install Tailwind:
```bash
npm install tailwindcss @tailwindcss/vite
```

### Configure `vite.config.ts`:
Update your `vite.config.ts` to include the Tailwind plugin:
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})
```

### Import Tailwind in `src/index.css`:
Add the following line to the top of your main CSS file:
```css
@import "tailwindcss";
```

## 4. Recommended Folder Structure
For a scalable MERN stack application, use the following structure:

```text
src/
├── assets/          # Static assets (images, icons)
├── components/      # Shared UI components
│   ├── common/      # Generic buttons, inputs, etc.
│   └── layout/      # Navbar, Sidebar, Footer
├── features/        # Feature-based logic (e.g., auth, hobbies)
│   ├── components/
│   ├── hooks/
│   └── services/
├── hooks/           # Global custom hooks
├── pages/           # Page components (routed)
├── services/        # API clients and data fetching logic
├── store/           # Zustand stores
├── types/           # TypeScript interfaces and types
└── utils/           # Helper functions and constants
```

## 5. Development Scripts
The following scripts are available in `package.json`:
- `npm run dev`: Start the development server.
- `npm run build`: Build the project for production.
- `npm run lint`: Run ESLint for code quality checks.
- `npm run preview`: Preview the production build locally.
