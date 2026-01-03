# Project Structure & Organization

## Overview
This project follows Next.js App Router conventions with a clear separation of concerns. The structure is designed to be scalable and maintainable as the project grows.

## Directory Structure

```
linkshortnerproject/
├── app/                    # Next.js App Router - Pages and layouts
│   ├── layout.tsx         # Root layout wrapper
│   ├── page.tsx           # Homepage (/)
│   ├── globals.css        # Global styles and Tailwind imports
│   └── (dashboard)/       # Optional: Dashboard routes group
│       └── page.tsx       # Dashboard page (/dashboard)
├── db/                    # Database layer
│   ├── index.ts          # Database client initialization
│   └── schema.ts         # Drizzle ORM schema definitions
├── lib/                  # Shared utilities and helpers
│   └── utils.ts          # Common utility functions (e.g., cn())
├── public/               # Static assets
├── docs/                 # Agent instructions and documentation
│   ├── authentication.md
│   ├── styling-and-utilities.md
│   ├── database-and-orm.md
│   └── project-structure.md
├── .github/              # GitHub-related files
│   └── prompts/          # Agent prompt instructions
├── AGENTS.md            # Main agent instructions reference
├── package.json         # Dependencies and scripts
├── tsconfig.json        # TypeScript configuration
├── next.config.ts       # Next.js configuration
├── drizzle.config.ts    # Drizzle ORM configuration
├── eslint.config.mjs    # ESLint configuration
└── postcss.config.mjs   # PostCSS configuration
```

## Directory Purposes

### `app/`
- **Purpose**: Contains all page routes and layouts
- **Convention**: Uses Next.js App Router file-based routing
- **Rules**:
  - `layout.tsx` wraps all pages below it
  - `page.tsx` is the actual page component
  - Route groups like `(dashboard)` can organize related pages without affecting URLs

### `db/`
- **Purpose**: Database configuration and schema
- **Contents**:
  - `index.ts`: Initialize and export database client
  - `schema.ts`: Define all tables and relationships

### `lib/`
- **Purpose**: Reusable utilities and helper functions
- **Examples**:
  - `utils.ts`: Common functions like `cn()` for class merging
  - Add new utilities here as needed

### `public/`
- **Purpose**: Static assets served directly
- **Types**: Images, fonts, icons, etc.
- **Access**: Referenced as `/filename` in code

### `docs/`
- **Purpose**: Agent instructions for LLM assistants
- **Structure**: Separate `.md` files for each layer/standard
- **Reference**: Linked from main `AGENTS.md` file

## Naming Conventions

### Files
- **React Components**: PascalCase (e.g., `UserCard.tsx`)
- **Non-Component Modules**: camelCase (e.g., `utils.ts`, `constants.ts`)
- **Config Files**: kebab-case or lowercase (e.g., `next.config.ts`)

### Directories
- Use lowercase with hyphens for multi-word directories
- Examples: `db/`, `lib/`, `public/`, `app/`

### Routes
- Use lowercase and hyphens for route segments
- Example: `/dashboard`, `/auth/callback`, `/api/urls/create`

## TypeScript Configuration

- **Target**: ES2017
- **Strict Mode**: Enabled for full type safety
- **Path Aliases**: `@/*` maps to root directory
- **Module Resolution**: Bundler mode for modern tooling

## Best Practices

- ✅ Keep routes in `app/` directory following App Router conventions
- ✅ Centralize database interactions in `db/`
- ✅ Use `lib/` for reusable utilities
- ✅ Keep components close to where they're used
- ✅ Use route groups `(name)/` to organize without URL changes
- ✅ Store static assets in `public/`
- ❌ Don't create arbitrary directories outside the established structure
- ❌ Don't scatter utilities across the codebase
- ❌ Don't store business logic in component files

## Adding New Features

1. **New Page**: Create `app/feature/page.tsx`
2. **New Database Table**: Add to `db/schema.ts` and run migration
3. **New Utility**: Add to `lib/utils.ts` or create new file in `lib/`
4. **New API Route**: Create `app/api/route-name/route.ts`

## Environment Configuration

Create a `.env.local` file in the root for local development:
```
DATABASE_URL=your_neon_database_url
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_key
CLERK_SECRET_KEY=your_clerk_secret
```

## References
- [Next.js App Router Documentation](https://nextjs.org/docs/app)
- [Next.js Project Structure](https://nextjs.org/docs/getting-started/project-structure)
