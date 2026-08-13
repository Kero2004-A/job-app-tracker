# Job App Tracker

A modern job application tracking app built with Next.js App Router, Better Auth, MongoDB, and a Kanban-style board.

## Features

- Email and password authentication (sign up, sign in, sign out)
- Automatic board initialization for each new user
- Kanban workflow for job applications
- Drag-and-drop card movement between columns
- Create, edit, move, and delete job applications
- Server actions with cache revalidation
- Route and mutation loading states for better UX

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- MongoDB + Mongoose
- Better Auth
- Tailwind CSS v4
- dnd-kit
- base-ui + shadcn-style components

## Project Structure

```text
app/                  # Pages, layouts, route handlers
components/           # UI and feature components
lib/                  # DB, auth, models, hooks, server actions
scripts/              # Utility scripts (seeding)
public/               # Static assets
```

## Prerequisites

- Node.js 20+
- npm (or equivalent package manager)
- A MongoDB database (Atlas or local)

## Environment Variables

Create a `.env.local` file in the project root:

```env
# MongoDB
MONGODB_URI="mongodb+srv://<username>:<password>@<cluster>/<db-name>?retryWrites=true&w=majority"

# Better Auth
BETTER_AUTH_SECRET="replace-with-a-long-random-secret"
BETTER_AUTH_URL="http://localhost:3000"
NEXT_PUBLIC_BETTER_AUTH_URL="http://localhost:3000"
```

Notes:

- Do not commit `.env.local`.
- If secrets were exposed before, rotate them immediately.

## Installation

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

Open http://localhost:3000.

## Available Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Start production server
npm run lint       # Run ESLint
npm run seed:jobs  # Seed sample job applications
```

## Database Seeding

The seed script inserts sample jobs into a user's board.

```bash
npm run seed:jobs
```

Current behavior:

- The script uses a hardcoded user ID inside `scripts/seed.ts`.
- Update that user ID before running if needed.

## Authentication Flow

1. User signs up with email and password.
2. A board is automatically initialized after user creation.
3. User signs in and is redirected to the dashboard.
4. Dashboard data is loaded from MongoDB and rendered in columns.

## Core Domain Model

- Board: Owns columns for a single user
- Column: Represents workflow stage and owns job cards
- JobApplication: Application details, order, status, metadata

## Loading UX

The app includes loading states at multiple levels:

- Route-level loading via App Router loading files
- Suspense fallback around async navbar session rendering
- Action-level pending states for create/update/delete/move/sign-out

## Deployment

Any Node-compatible Next.js host can run this app.

Typical production steps:

```bash
npm ci
npm run build
npm run start
```

Set all required environment variables in your host platform.

## License

This project is currently unlicensed.
