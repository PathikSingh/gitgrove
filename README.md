# GitGrove

GitGrove turns a GitHub profile into a cinematic world you can explore. Healthy repositories rise into a living forest, neglected work drifts toward the graveyard, and the entire experience is presented as a stylized 3D ride-through.

## Overview

GitGrove is a Next.js application that transforms public GitHub activity into an atmospheric visual scene. Visitors can search a public username, generate a grove, and move through the landscape with a mounted third-person camera. The project is designed as both a technical showcase and a memorable product concept.

## Highlights

- Search-first landing page for public GitHub profiles
- Repository classification that separates thriving work from abandoned projects
- Interactive 3D grove built with React Three Fiber and Drei
- Mounted traversal, gaze-aware labels, cinematic intro flow, and minimap support
- Mobile/WebGL fallback for devices that cannot render the full 3D scene
- Demo and health-check routes for development and review

## Tech Stack

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS v4
- Three.js, React Three Fiber, and Drei
- TanStack Query and Zustand

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Create local environment variables

```bash
copy .env.example .env.local
```

`GITHUB_SERVER_TOKEN` is optional for local demos, but recommended if you want better GitHub API rate limits.

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and try:

- `/grove/demo`
- `/grove/vercel`
- `/grove/torvalds`

## Available Scripts

```bash
npm run dev
npm run lint
npm run typecheck
npm run build
npm run start
```

## Project Structure

```text
app/           Routes, layouts, and API handlers
components/    UI components, scene systems, and 3D objects
hooks/         Reusable client hooks
lib/           GitHub logic, grove mapping, and utilities
store/         Zustand stores
types/         Shared TypeScript models
public/        Static assets
```

## Current Scope

The public visualization flow is implemented and runnable today. Authentication, billing, persistence, and outbound integrations have environment placeholders, but they are intentionally not wired in this version of the repository.

The current rider and mount are procedural so the project stays portable without depending on a separate 3D asset pipeline.

## Validation

Run the standard verification suite with:

```bash
npm run lint
npm run typecheck
npm run build
```

## License

This repository does not include a license yet. If you want to open-source it for reuse, adding a license is the next repo-level improvement to make.
