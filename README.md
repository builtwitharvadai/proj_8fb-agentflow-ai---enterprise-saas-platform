# AgentFlow AI - Enterprise SaaS Platform

A production-ready, enterprise-grade AI Agent SaaS platform built with Next.js App Router that enables organizations to create, manage, deploy, and monetize AI agents for business automation. The platform features multi-tenancy, RBAC, subscription management, AI agent builders, workflow automation, knowledge base integration, analytics, and white-labeling.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript 5.3+ (strict mode)
- **UI Library**: React 18
- **Module System**: ESM
- **Runtime**: Node.js >= 18.17.0

## Getting Started

### Prerequisites

- Node.js >= 18.17.0
- npm >= 9.0.0

### Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the environment variable template and adjust values:

   ```bash
   cp .env.example .env.local
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

   The app will be available at <http://localhost:3000>.

## Folder Structure

```
.
├── src/
│   ├── app/          # Next.js App Router routes, layouts, and pages
│   ├── components/   # Reusable UI components (shared across features)
│   ├── features/     # Feature-based modules (agents, tenants, subscriptions, ...)
│   ├── lib/          # Utilities, helpers, validators, API clients
│   ├── mock-api/     # Mock API layer for Phase 1 frontend development
│   └── types/        # Shared TypeScript type definitions
├── .env.example      # Template for required environment variables
└── next.config.js    # Next.js configuration
```

## Environment Variables

All required environment variables are documented in [`.env.example`](./.env.example). For local development overrides, copy [`.env.local.example`](./.env.local.example) to `.env.local` — that file is gitignored and intended for per-developer customization.

Key variables:

- `NEXT_PUBLIC_APP_URL` — Public origin of the application
- `NEXT_PUBLIC_API_URL` — Base path for the mock or live API
- `DATABASE_URL` — PostgreSQL connection string (future)
- `REDIS_URL` — Redis connection string (future)
- `NEXTAUTH_URL` / `NEXTAUTH_SECRET` — Auth configuration
- `SENTRY_DSN` — Error monitoring (future)

## Development Commands

| Command              | Description                                       |
| -------------------- | ------------------------------------------------- |
| `npm run dev`        | Start the Next.js development server              |
| `npm run build`      | Build the production bundle                       |
| `npm run start`      | Run the production server (after `build`)        |
| `npm run type-check` | Run the TypeScript compiler in `--noEmit` mode    |

## Deployment

The application is built with `output: 'standalone'` to support both Vercel and Kubernetes deployments.

- **Vercel**: Push to the connected branch — the platform builds and deploys automatically.
- **Kubernetes**: Build the standalone output and package it in a container image; expose port `3000`.

## Contributing

Contributing guidelines are coming soon. In the meantime, please follow the conventions enforced by the project's TypeScript and lint configurations, and keep changes scoped to a single feature or fix per pull request.
