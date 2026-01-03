# Database & ORM Guidelines

## Overview
This project uses **Drizzle ORM** as the database abstraction layer with **Neon** as the serverless PostgreSQL provider. This provides type-safe database interactions with full TypeScript support.

## Technology Stack

- **ORM**: Drizzle ORM
- **Database**: PostgreSQL (via Neon serverless)
- **Driver**: Neon serverless driver
- **Migration Tool**: Drizzle Kit

## Key Principles

### 1. Type-Safe Queries
- Drizzle provides full TypeScript type safety for all database operations
- All queries are validated at compile time
- No raw SQL strings unless absolutely necessary

### 2. Schema Definition
- Define all database tables and relationships in `db/schema.ts`
- Use Drizzle's schema builder for creating tables, columns, and relationships
- Keep schema definitions organized and well-commented

### 3. Database Client
- Initialize and export database client from `db/index.ts`
- Reuse the same database instance throughout the application
- Never create multiple database connections

### 4. Migrations
- Use Drizzle Kit for managing schema migrations
- Run migrations before deploying changes to production
- Keep migration history clean and documented

## Configuration Files

### `drizzle.config.ts`
- Central configuration for Drizzle and migrations
- Defines database connection, schema location, and output directories
- Should reference environment variables for sensitive credentials

### `db/schema.ts`
- Define all database tables and relationships here
- Export table definitions for use in queries
- Include indexes, constraints, and relationships

### `db/index.ts`
- Initialize and export the database client
- Use Neon serverless driver for PostgreSQL connections
- Export any custom query functions or utilities

## Common Patterns

### Defining a Table
```typescript
// db/schema.ts
import { pgTable, serial, varchar, timestamp, boolean } from "drizzle-orm/pg-core";

export const urls = pgTable("urls", {
  id: serial("id").primaryKey(),
  shortCode: varchar("short_code").unique().notNull(),
  originalUrl: varchar("original_url").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  isActive: boolean("is_active").default(true),
});
```

### Initializing Database Client
```typescript
// db/index.ts
import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import * as schema from "./schema";

const sql = neon(process.env.DATABASE_URL!);
export const db = drizzle(sql, { schema });
```

### Querying Data
```typescript
// Using select
const result = await db.select().from(urls).where(eq(urls.shortCode, "abc123"));

// Using insert
await db.insert(urls).values({
  shortCode: "abc123",
  originalUrl: "https://example.com",
});

// Using update
await db.update(urls).set({ isActive: false }).where(eq(urls.id, 1));

// Using delete
await db.delete(urls).where(eq(urls.id, 1));
```

### Relationships
```typescript
// db/schema.ts
import { pgTable, serial, varchar, integer, foreignKey } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: varchar("name").notNull(),
});

export const urls = pgTable(
  "urls",
  {
    id: serial("id").primaryKey(),
    shortCode: varchar("short_code").notNull(),
    userId: integer("user_id").notNull(),
  },
  (table) => ({
    userRelation: foreignKey({
      columns: [table.userId],
      foreignColumns: [users.id],
    }),
  })
);
```

## Best Practices

- ✅ Always use parameterized queries (Drizzle handles this)
- ✅ Define relationships in schema using foreign keys
- ✅ Use appropriate data types for columns
- ✅ Add indexes for frequently queried columns
- ✅ Use timestamps for created_at and updated_at tracking
- ✅ Keep database client initialization centralized
- ❌ Don't use raw SQL unless absolutely necessary
- ❌ Don't create multiple database connections
- ❌ Don't skip migrations in development

## Development Workflow

1. **Define Schema**: Update `db/schema.ts` with new tables/columns
2. **Generate Migration**: Run Drizzle Kit to generate migration files
3. **Review Migration**: Check generated SQL for accuracy
4. **Run Migration**: Apply migration to development database
5. **Test Queries**: Verify new queries work correctly
6. **Deploy**: Run migrations on production database before deploying code

## Environment Setup

Ensure these environment variables are configured:
- `DATABASE_URL`: Connection string for Neon PostgreSQL database
- Typically loaded from `.env.local` in development

## References
- [Drizzle ORM Documentation](https://orm.drizzle.team)
- [Drizzle + Next.js Guide](https://orm.drizzle.team/docs/get-started-postgresql)
- [Neon Documentation](https://neon.tech/docs)
