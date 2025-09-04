# Menu Management System

## Overview

This is a full-stack restaurant menu management application built with React and Express.js. The system provides a dual interface: a customer-facing menu display with Persian language support and an admin panel for managing categories and menu items. The application features a modern UI built with shadcn/ui components and uses an in-memory storage system that can be easily migrated to a PostgreSQL database using Drizzle ORM.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: shadcn/ui components with Radix UI primitives
- **Styling**: Tailwind CSS with a custom emerald and cream color theme
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with JSON responses
- **Error Handling**: Global error middleware with structured error responses
- **Development**: Hot reload with Vite integration for development mode

### Data Storage Architecture
- **Current Implementation**: In-memory storage using Map data structures
- **Database Ready**: Drizzle ORM configured for PostgreSQL migration
- **Schema Definition**: Shared schema between client and server using Drizzle and Zod
- **Data Models**: Categories and menu items with relational structure

### Authentication and Authorization
- **Current State**: No authentication system implemented
- **Session Management**: Basic session storage configured but not actively used
- **Admin Access**: Open admin panel without authentication (development setup)

### API Structure
- **Base Path**: `/api`
- **Categories Endpoints**:
  - `GET /api/categories` - List all categories
  - `GET /api/categories/with-items` - Categories with nested menu items
  - `POST /api/categories` - Create new category
  - `PUT /api/categories/:id` - Update category
  - `DELETE /api/categories/:id` - Delete category
- **Menu Items Endpoints**:
  - `GET /api/menu-items` - List all menu items
  - `GET /api/menu-items/with-category` - Items with category information
  - `POST /api/menu-items` - Create new menu item
  - `PUT /api/menu-items/:id` - Update menu item
  - `DELETE /api/menu-items/:id` - Delete menu item

### Development Workflow
- **Build Process**: Vite for frontend, esbuild for backend bundling
- **Development Server**: Express with Vite middleware integration
- **Type Safety**: Shared types between frontend and backend
- **Code Organization**: Monorepo structure with client, server, and shared directories

## External Dependencies

### Core Framework Dependencies
- **@vitejs/plugin-react**: React plugin for Vite build system
- **express**: Node.js web framework for API server
- **drizzle-orm**: Type-safe ORM for database operations
- **@neondatabase/serverless**: Neon database driver for PostgreSQL

### UI and Styling Dependencies
- **@radix-ui/***: Comprehensive set of UI primitives (accordion, dialog, dropdown, etc.)
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Utility for managing component variants
- **lucide-react**: Icon library for React components

### State Management and Data Fetching
- **@tanstack/react-query**: Server state management and caching
- **react-hook-form**: Form state management with validation
- **@hookform/resolvers**: Validation resolvers for React Hook Form
- **zod**: Schema validation library

### Development and Build Tools
- **typescript**: Type checking and compilation
- **tsx**: TypeScript execution environment
- **esbuild**: Fast JavaScript bundler for production builds
- **drizzle-kit**: Database migration and introspection toolkit

### Routing and Navigation
- **wouter**: Minimalist routing library for React applications

### Session and Storage
- **connect-pg-simple**: PostgreSQL session store for Express sessions (configured but not actively used)

### Utility Libraries
- **date-fns**: Modern JavaScript date utility library
- **clsx**: Utility for constructing className strings
- **nanoid**: URL-safe unique ID generator

### Replit Integration
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Development tooling for Replit environment