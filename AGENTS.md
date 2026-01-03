# LLM Agent Instructions

This document serves as the central reference for all coding standards, architectural patterns, and best practices for this project. All LLM agents should refer to these guidelines when generating, modifying, or reviewing code.

## Quick Links

- [Authentication Guidelines](./docs/authentication.md) - Clerk integration, protected routes, auth flows
- [Styling & Utilities](./docs/styling-and-utilities.md) - Tailwind CSS, utility functions, responsive design
- [shadcn/ui Components](./docs/shadcn-ui-guidelines.md) - Component library, usage patterns, best practices
- [Database & ORM](./docs/database-and-orm.md) - Drizzle ORM, schema design, database operations
- [Project Structure](./docs/project-structure.md) - Directory organization, file naming, folder purposes
- [TypeScript & Code Quality](./docs/typescript-and-code-quality.md) - Type safety, ESLint standards, best practices

## Technology Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Framework** | Next.js | 16.1.1 |
| **Runtime** | React | 19.2.3 |
| **Language** | TypeScript | ^5 |
| **Styling** | Tailwind CSS | ^4 |
| **Database** | PostgreSQL (Neon) | - |
| **ORM** | Drizzle ORM | ^0.45.1 |
| **Authentication** | Clerk | ^6.36.5 |
| **Icons** | Lucide React | ^0.562.0 |
| **Linting** | ESLint | ^9 |

## Core Principles

### 1. Type Safety First
- All code must be fully typed with TypeScript
- Strict mode is enabled - no implicit `any` types
- Use type inference intelligently, explicit types when needed

### 2. Single Authentication Provider
- **Clerk is the only authentication method** for this project
- No alternative auth solutions should be implemented
- All auth flows must launch as modals, not full-page redirects

### 3. Utility-First Styling
- Use Tailwind CSS utilities for all styling
- Always use `cn()` helper for safe class composition
- Support both light and dark modes

### 4. Type-Safe Database Operations
- Use Drizzle ORM exclusively for database interactions
- Define all schemas in `db/schema.ts`
- Queries are type-safe at compile time

### 5. Scalable Project Organization
- Follow Next.js App Router conventions
- Keep related code organized in appropriate directories
- Use route groups to organize without URL changes

## Project Goals

This is a **link shortener application** with user authentication and URL management. Key features:
- User authentication via Clerk
- URL shortening and management
- Protected dashboard for authenticated users
- Responsive design supporting light and dark modes

## ⚠️ CRITICAL: Read Documentation Before Coding

**ALWAYS read the relevant individual instructions file in the `/docs` directory BEFORE generating any code.** This is non-negotiable and essential for maintaining consistency, quality, and project standards.

## When to Reference This Documentation

- **⚠️ BEFORE writing any code**: Read the relevant `.md` file in `/docs` directory for your feature area - this is mandatory
- **When unsure about implementation**: Look up the specific layer (Auth, DB, Styling, etc.) in the `/docs` files
- **When creating new features**: Review the architectural patterns in the appropriate documentation file
- **When debugging issues**: Reference best practices in the relevant documentation to ensure compliance

## File Organization

```
docs/
├── authentication.md           # Auth with Clerk, protected routes, redirects
├── styling-and-utilities.md   # Tailwind, cn(), responsive design
├── database-and-orm.md        # Drizzle ORM, schema, migrations
├── project-structure.md       # Directory layout, naming, organization
├── typescript-and-code-quality.md  # Type safety, ESLint, code patterns
└── ...                        # Additional documentation as needed
```

## Development Workflow

1. **Understanding Requirements**: Review the relevant `.md` documentation
2. **Planning Implementation**: Follow architectural patterns from guidelines
3. **Writing Code**: Adhere to coding standards and best practices
4. **Testing**: Verify functionality and compliance with standards
5. **Code Review**: Check against guidelines before committing

## Quick Reference: Common Tasks

### Adding a Protected Route
→ See [Authentication Guidelines](./docs/authentication.md)

### Creating a Reusable Component
→ See [shadcn/ui Components](./docs/shadcn-ui-guidelines.md)

### Styling & UI Elements
→ See [shadcn/ui Components](./docs/shadcn-ui-guidelines.md) and [Styling & Utilities](./docs/styling-and-utilities.md)

### Defining a New Database Table
→ See [Database & ORM](./docs/database-and-orm.md)

### Organizing New Feature
→ See [Project Structure](./docs/project-structure.md)

### Writing Type-Safe Code
→ See [TypeScript & Code Quality](./docs/typescript-and-code-quality.md)

## Environment Setup

Required environment variables:
- `DATABASE_URL`: Neon PostgreSQL connection string
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`: Clerk public key
- `CLERK_SECRET_KEY`: Clerk secret key

## Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run start     # Start production server
npm run lint      # Run ESLint
```

## Key Reminders

⚠️ **MANDATORY**: Always read the relevant individual instructions file in `/docs` before generating code - this ensures compliance with project standards and architectural patterns.

⚠️ **Critical Rules**:
- Use Clerk exclusively for authentication
- Always use `cn()` for class composition
- Maintain full TypeScript type safety
- Follow Next.js App Router conventions
- Run migrations before deploying database changes

## Updating This Documentation

When adding new architectural patterns or standards:
1. Create a new `.md` file in the `/docs` directory
2. Use clear, concise language with practical examples
3. Include a "Best Practices" section with do's and don'ts
4. Link the new doc from this file in the Quick Links section

---

**Last Updated**: January 2, 2026  
**Version**: 1.0  
**Status**: Active