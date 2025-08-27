# Overview

"Harry's Games" - A full-stack gaming platform built with React and Express.js, featuring a collection of classic games including Tic-Tac-Toe, Snake, Memory, Puzzle, and Minecraft. The application uses a modern tech stack with Vite for frontend tooling, shadcn/ui for component library, and Drizzle ORM with PostgreSQL for data persistence.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Build Tool**: Vite for fast development and optimized production builds
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom CSS variables for theming, supporting dark mode
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **State Management**: React Query (TanStack Query) for server state management
- **Form Handling**: React Hook Form with Zod validation schemas

## Backend Architecture
- **Server**: Express.js with TypeScript for API endpoints
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Session Management**: Express sessions with PostgreSQL storage via connect-pg-simple
- **Development**: Hot module replacement and error overlays via Vite integration
- **Storage Layer**: Abstracted storage interface with in-memory implementation for development

## Data Storage
- **Primary Database**: PostgreSQL hosted on Neon serverless platform
- **ORM**: Drizzle ORM with schema-first approach and automatic type generation
- **Migrations**: Drizzle Kit for database schema management and migrations
- **Session Store**: PostgreSQL-backed session storage for user authentication

## Authentication and User Management
- Basic user schema with username/password authentication
- Zod schemas for input validation and type safety
- Session-based authentication with secure cookie handling
- User storage interface supporting CRUD operations

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting platform
- **Drizzle ORM**: Type-safe ORM with PostgreSQL dialect support

## Frontend Libraries
- **Radix UI**: Accessible component primitives for building the UI
- **TanStack Query**: Server state management and caching
- **Wouter**: Lightweight routing solution
- **Date-fns**: Date manipulation and formatting utilities
- **Embla Carousel**: Touch-friendly carousel components

## Development Tools
- **Vite**: Frontend build tool with HMR and development server
- **TypeScript**: Static type checking across frontend and backend
- **Tailwind CSS**: Utility-first CSS framework
- **PostCSS**: CSS processing with Autoprefixer
- **ESBuild**: Fast JavaScript bundler for production builds

## UI and Styling
- **shadcn/ui**: Pre-built accessible components
- **Class Variance Authority**: Component variant management
- **Tailwind Merge**: Utility for merging Tailwind classes
- **Lucide React**: Icon library for consistent iconography

## Backend Infrastructure
- **Express.js**: Web application framework
- **tsx**: TypeScript execution environment for development
- **connect-pg-simple**: PostgreSQL session store adapter