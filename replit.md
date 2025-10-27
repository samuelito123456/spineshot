# Knife Hit Game

## Overview

This is a 3D browser-based knife throwing game built with React Three Fiber. Players throw knives at rotating targets to progress through stages, with boss battles every 5 levels. The game features collectible apples, unlockable knives, and increasing difficulty through varied rotation patterns.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React 18 with TypeScript for UI components
- React Three Fiber (@react-three/fiber) for 3D rendering via Three.js
- React Three Drei (@react-three/drei) for 3D utilities and helpers
- Vite as build tool and dev server
- Tailwind CSS with Radix UI components for 2D UI overlays

**State Management:**
- Zustand stores with subscribeWithSelector middleware for game state
- Three separate stores:
  - `useKnifeHit`: Core game logic (stages, scoring, knife throwing mechanics, rotation patterns)
  - `useKnives`: Knife collection and unlocking system
  - `useAudio`: Sound effects and music management

**3D Scene Structure:**
- Canvas component wraps the entire 3D scene
- Game objects rendered as Three.js meshes (knives, targets, apples, particles)
- Custom rotation patterns (steady, accelerating, decelerating, pause, reverse) for increasing difficulty
- Boss stages every 5 levels with unique target designs

**Game Phases:**
- `menu`: Initial screen with options
- `playing`: Active gameplay
- `level_complete`: Transition between stages
- `game_over`: End game screen

**Asset Handling:**
- GLSL shader support via vite-plugin-glsl
- Support for 3D models (.gltf, .glb) and audio files (.mp3, .ogg, .wav)
- Custom font loading (@fontsource/inter)

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript (ESM modules)
- Custom Vite middleware integration for development HMR
- Separate build process: Vite for client, esbuild for server

**API Structure:**
- RESTful routes registered via `registerRoutes` function
- All API routes prefixed with `/api`
- Custom logging middleware for API requests
- Error handling middleware with status code mapping

**Data Layer:**
- Storage abstraction interface (`IStorage`) for flexible data persistence
- Current implementation: `MemStorage` (in-memory storage)
- Designed to swap with database implementation (e.g., Drizzle ORM with PostgreSQL)
- User schema defined in shared folder for type safety across client/server

**Development Setup:**
- Vite dev server runs in middleware mode
- Express serves Vite-transformed files during development
- Production: Vite builds static files, Express serves them from `dist/public`

### External Dependencies

**Database (Configured but not actively used):**
- Drizzle ORM configured with PostgreSQL dialect
- Neon Database serverless driver (@neondatabase/serverless)
- Connection via DATABASE_URL environment variable
- Schema: Users table with username/password fields
- Migration output directory: `./migrations`

**3D Graphics:**
- Three.js: Core 3D engine
- React Three Fiber: React renderer for Three.js
- React Three Drei: Helper components (useTexture, etc.)
- React Three Postprocessing: Visual effects (not heavily used)

**UI Libraries:**
- Radix UI: Comprehensive primitive components (dialogs, dropdowns, tooltips, etc.)
- Tailwind CSS: Utility-first styling with custom theme
- class-variance-authority & clsx: Dynamic className management
- Lucide React: Icon system

**Client State:**
- Zustand: Lightweight state management
- TanStack Query: API data fetching (configured but minimal usage)
- React Hook Form: Form validation (not actively used)

**Build Tools:**
- Vite: Fast development server and optimized production builds
- esbuild: Fast server-side bundling
- TypeScript: Type safety across entire stack
- tsx: TypeScript execution for development

**Audio:**
- Browser native HTMLAudioElement for sound effects and background music
- Separate audio files for hit, success, and background music
- Mute/unmute toggle functionality

**Local Storage:**
- High score persistence
- Knife collection unlock state
- Current knife selection

**Type Safety:**
- Shared schema definitions between client and server
- Zod for runtime validation (drizzle-zod integration)
- Path aliases (@/ for client, @shared for shared code)