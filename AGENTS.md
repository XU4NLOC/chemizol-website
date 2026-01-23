# Agentic Coding Guidelines - Chemizol Website

This document provides essential information for agentic coding assistants working on the Chemizol B2B Chemical Website.

## 1. Tech Stack Overview
- **Framework:** React 18 (Functional Components, Hooks)
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS 4 (Utility-first, using `@tailwindcss/vite`)
- **UI Components:** Radix UI primitives (shadcn/ui style architecture)
- **Icons:** Lucide React
- **Animations:** Motion (formerly Framer Motion, imported from `motion/react`)
- **Routing:** React Router Dom 7
- **Language:** TypeScript

## 2. Project Structure
- `src/components/`: Page-level components (e.g., `Homepage.tsx`, `AboutPage.tsx`).
- `src/components/ui/`: Low-level, reusable UI primitives based on Radix UI.
- `src/assets/`: Static assets like images and logos.
- `src/styles/`: Global CSS and Tailwind configurations.
- `public/`: Public static assets.

## 3. Development Commands
- **Start Development Server:** `npm run dev`
- **Build for Production:** `npm run build`
- **Lint Code:** `npx eslint .`
- **Type Check:** `npx tsc --noEmit`

### Testing
*Note: No test framework is currently configured in the codebase. If adding tests, prefer **Vitest** for Vite compatibility.*
- **Run Tests (if added):** `npm run test`
- **Run Single Test:** `npx vitest run path/to/file.test.ts`

## 4. Code Style & Conventions

### Components
- Use functional components with explicit `export` (preferred: named exports).
- Favor the `export function ComponentName() {}` syntax for better IDE discoverability.
- Use PascalCase for component filenames and function names.
- Keep components focused; extract complex logic into hooks or utility functions.

### Types & Interfaces
- Use `type` for component props and simple state definitions.
- Use `interface` for complex objects or when extending other interfaces.
- Always define prop types for components.
- Avoid `any`. Use strict typing wherever possible.
- Naming: `[ComponentName]Props` for prop types.

### Styling with Tailwind CSS 4
- Follow a mobile-first approach.
- Use utility classes for all styling. Avoid custom CSS files unless absolutely necessary.
- Use the `cn()` utility (built on `clsx` and `tailwind-merge`) for conditional class joining.
- Maintain consistent spacing using the standard Tailwind spacing scale.
- For complex transitions, favor `motion` components over pure CSS transitions.

### Animations (Motion)
- Import from `motion/react`.
- Use `initial`, `animate`, `whileInView`, and `transition` props for declarative animations.
- Prefer `viewport={{ once: true }}` for scroll-triggered entrance animations.

### Routing
- Navigation is handled via `react-router-dom`.
- Use `<Link>` for internal navigation to avoid full page reloads.
- Routes are defined in `src/App.tsx`.

### Icons
- Use `lucide-react` for all iconography.
- Maintain consistent sizing (usually `w-5 h-5` or `w-6 h-6`).

### Error Handling
- Use standard `try/catch` blocks for asynchronous operations (e.g., form submissions).
- For UI-level errors, rely on React Router's `ErrorBoundary` or implement local error states.

### Imports
- Group imports logically:
  1. React and standard library hooks.
  2. Third-party libraries (Lucide, Motion, etc.).
  3. UI components from `@/components/ui`.
  4. Local components and assets.
  5. Styles/Types.
- Use relative paths (e.g., `./components`) or aliases if configured in `tsconfig.json`.

## 5. Implementation Guidelines

### Adding a New Page
1. Create the component in `src/components/[PageName]Page.tsx`.
2. Use `motion.section` or `motion.div` for entrance animations.
3. Add the route to `src/App.tsx`.
4. Ensure the page is accessible via the `Navigation` or `Footer` components.

### Modifying UI Components
- UI components in `src/components/ui/` are primitives. Modify them with caution as they affect the entire site.
- Use `class-variance-authority` (CVA) for components with multiple variants (e.g., Buttons).

### Assets
- Place images in `src/assets/` or `public/`.
- Use `ImageWithFallback` for critical images to ensure graceful loading.

## 6. Interaction Protocol for Agents
- **Consistency:** Always check `src/components/ui/` before creating a new component. Use existing primitives whenever possible.
- **Verification:** After making changes, run `npm run build` to ensure no build-breaking errors were introduced.
- **Safety:** Do not modify `eslint.config.js` or `vite.config.ts` without explicit instruction.
- **Proactiveness:** If you notice a missing type or a potential optimization in an existing component you are touching, fix it.

---
*Created by Antigravity - Last Updated: January 2026*
