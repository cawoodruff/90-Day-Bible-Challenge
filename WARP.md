# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Development Commands

### Essential Commands
- `npm run dev` - Start the development server (opens on http://localhost:3000)
- `npm run build` - Create production build
- `npm start` - Start production server
- `npm run lint` - Run ESLint to check code quality

### Development Workflow
- The app uses Next.js 13.5.1 with App Router
- Development server supports hot reloading for immediate feedback
- TypeScript is configured with strict mode enabled

## Architecture Overview

### Project Structure
This is a Next.js web application for tracking a 90-day Bible reading challenge. The app is built with modern React patterns and focuses on user experience with animations and persistent state management.

### Key Components Architecture

**State Management Pattern:**
- Uses the `useReadingProgress` hook as the central state manager for reading progress
- Implements localStorage persistence for user progress across sessions
- State is lifted up to the main page component and passed down to child components

**Component Hierarchy:**
```
Home (app/page.tsx)
├── ParallaxBackground (visual wrapper)
├── FloatingSymbols (decorative animations)
├── Header (progress display)
├── StatsDashboard (completion metrics)
├── ReadingList (main interaction component)
└── Footer (completion status)
```

**Data Flow:**
- Reading schedule data is centralized in `lib/data.ts` (90 days of Bible readings)
- Progress state flows from `useReadingProgress` → Home → ReadingList
- User interactions (checkbox toggles) flow back up through callback props

### Key Technologies and Patterns

**UI Framework:**
- Radix UI primitives for accessible components
- Tailwind CSS with custom design system colors and animations
- Framer Motion for sophisticated animations and micro-interactions

**Animation System:**
- `AnimatedReveal` component provides reusable entrance animations
- Staggered scroll-triggered animations using custom `useScrollTrigger` hook
- Custom Tailwind keyframes for floating, pulsing, and sliding effects

**Performance Optimizations:**
- Client-side rendering with 'use client' directives where needed
- useMemo for expensive statistics calculations
- Intersection Observer for scroll-based animations

### Custom Hooks
- `useReadingProgress` - Manages reading completion state and localStorage persistence
- `useScrollTrigger`/`useStaggeredScrollTrigger` - Handles scroll-based animation triggers
- `useParallax` - Manages parallax background effects

### Styling System
- CSS custom properties for theme colors
- Special color schemes for different reading day types (regular, rest days)
- Responsive design with mobile-first approach
- Custom animations for enhanced user engagement

### Data Structure
The reading schedule is a static array of 90 reading assignments, with special handling for "rest days" (days 30, 60, 90) that have different visual styling and are intended as review/reflection days.