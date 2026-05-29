# Project Overview: my-profile

This is a modern web application built with **Next.js**, **TypeScript**, and **Tailwind CSS**. It follows the **Next.js App Router** architecture and is designed to be a personal profile or portfolio site.

## Technologies

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS (v4) with CSS variables
- **Package Manager:** npm (based on `package-lock.json`)
- **Linting:** ESLint
- **Fonts:** Geist and Geist Mono (optimized via `next/font`)

## Getting Started

### Prerequisites

- Node.js (version supported by Next.js 16+)
- npm

### Installation

From the `my-profile` directory, run:

```bash
npm install
```

### Building and Running

Commands are executed from the `my-profile` directory:

- **Development Server:** `npm run dev`
- **Build for Production:** `npm run build`
- **Start Production Server:** `npm run start`
- **Linting:** `npm run lint`

## Project Structure

- `my-profile/app/`: Contains the application routes, layouts, and global styles.
  - `page.tsx`: The main entry point for the home page.
  - `layout.tsx`: The root layout for the application.
  - `globals.css`: Global CSS and Tailwind CSS configuration.
- `my-profile/public/`: Static assets like images and icons.
- `my-profile/next.config.ts`: Next.js configuration.
- `my-profile/tsconfig.json`: TypeScript configuration.
- `my-profile/eslint.config.mjs`: ESLint configuration.

## Development Conventions

- **Component Pattern:** Use functional components with TypeScript interfaces for props.
- **Styling:** Prefer Tailwind CSS utility classes for styling. Global styles and theme variables are defined in `app/globals.css`.
- **File Naming:** Use kebab-case for directories and PascalCase or kebab-case for component files as per project preference (currently using `page.tsx` and `layout.tsx`).
- **Imports:** Use absolute imports if configured in `tsconfig.json` (check `paths` property).
- **Icons/Images:** Place static assets in the `public/` directory and use the `next/image` component for optimized image rendering.
