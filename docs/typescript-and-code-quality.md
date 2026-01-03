# TypeScript & Code Quality Guidelines

## Overview
This project uses **TypeScript** with strict type checking and **ESLint** for code quality. All code should be fully typed and follow the established linting rules.

## TypeScript Standards

### 1. Strict Type Checking
- Strict mode is **enabled** in `tsconfig.json`
- All variables, parameters, and return types must be fully typed
- No implicit `any` types allowed
- Use type inference where appropriate, explicit types when needed

### 2. Type Annotations
```typescript
// ✅ Good: Explicit types
function calculateTotal(items: Array<Item>, taxRate: number): number {
  return items.reduce((sum, item) => sum + item.price, 0) * (1 + taxRate);
}

// ✅ Good: Using interfaces
interface User {
  id: number;
  name: string;
  email: string;
}

// ❌ Bad: Implicit any
function processData(data) {
  return data.value;
}

// ❌ Bad: Type assertion instead of proper typing
const value = data as any;
```

### 3. Using `unknown` and Type Guards
- Use `unknown` instead of `any` for truly unknown types
- Always include type guards before using unknown values

```typescript
// ✅ Good: Type guard pattern
function processValue(value: unknown): string {
  if (typeof value === "string") {
    return value.toUpperCase();
  }
  if (typeof value === "number") {
    return value.toString();
  }
  throw new Error("Unexpected type");
}
```

### 4. React Component Types
```typescript
// ✅ Good: Fully typed React component
interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

export function Button({
  children,
  onClick,
  disabled = false,
  className,
}: ButtonProps): React.ReactElement {
  return (
    <button onClick={onClick} disabled={disabled} className={className}>
      {children}
    </button>
  );
}
```

### 5. Async/Promise Typing
```typescript
// ✅ Good: Explicit return type
async function fetchUser(id: number): Promise<User> {
  const response = await fetch(`/api/users/${id}`);
  const data: User = await response.json();
  return data;
}

// ✅ Good: Typing Promise-based functions
function handleError(error: Error): void {
  console.error("An error occurred:", error.message);
}
```

## ESLint Standards

### Enabled Rules
- Type safety rules: `@typescript-eslint/no-explicit-any`, `@typescript-eslint/no-unused-vars`
- Code consistency: No console.log in production code (where applicable)
- Next.js specific: Rules for App Router, Image optimization, etc.

### Running ESLint
```bash
npm run lint
```

### Fixing Auto-Fixable Issues
```bash
npm run lint -- --fix
```

## Code Quality Best Practices

### 1. Naming Conventions
- **Variables**: camelCase (e.g., `userName`, `isLoading`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `MAX_RETRIES`, `API_TIMEOUT`)
- **Types/Interfaces**: PascalCase (e.g., `UserData`, `ApiResponse`)
- **Functions**: camelCase (e.g., `calculateTotal`, `formatDate`)
- **Classes**: PascalCase (e.g., `UserService`, `DatabaseClient`)

### 2. Function Design
```typescript
// ✅ Good: Single responsibility, descriptive name
function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ✅ Good: Clear parameter and return types
function getUserById(userId: number): Promise<User | null> {
  return db.select().from(users).where(eq(users.id, userId)).then(r => r[0] || null);
}

// ❌ Bad: Too many responsibilities
function process(data: any): any {
  // Does validation, transformation, and persistence
}
```

### 3. Error Handling
```typescript
// ✅ Good: Proper error handling
try {
  const result = await fetchData();
  return result;
} catch (error) {
  if (error instanceof TypeError) {
    console.error("Type error:", error.message);
  } else if (error instanceof Error) {
    console.error("Error:", error.message);
  } else {
    console.error("Unknown error");
  }
  throw new Error("Failed to fetch data");
}
```

### 4. Comments and Documentation
```typescript
// ✅ Good: Meaningful comments
/**
 * Validates user input and returns sanitized data
 * @param input - Raw user input
 * @returns Sanitized input or null if invalid
 */
function validateInput(input: string): string | null {
  if (!input || input.trim().length === 0) {
    return null;
  }
  return input.trim().toLowerCase();
}

// ❌ Bad: Obvious comments
// Increment i
i++;

// ❌ Bad: Outdated comments
// TODO: Fix this bug (comment from 2 years ago)
```

## Import/Export Standards

### Organized Imports
```typescript
// ✅ Good: Grouped imports
// External dependencies
import { useState } from "react";
import type { ReactNode } from "react";

// Internal components
import { Button } from "@/components/Button";
import { cn } from "@/lib/utils";

// Types
import type { User } from "@/types";
```

### Using `import type`
```typescript
// ✅ Good: Separate type imports
import type { User, Post } from "@/db/schema";
import { db } from "@/db";

// ❌ Bad: Mixing types and values
import { User, Post, db } from "@/db";
```

## Common Patterns

### Optional Chaining and Nullish Coalescing
```typescript
// ✅ Good: Safe property access
const userName = user?.profile?.name ?? "Anonymous";

// ✅ Good: Safe function calls
user?.methods?.logout?.();

// ❌ Bad: Unsafe access
const userName = user.profile.name; // Can throw if user.profile is null
```

### Destructuring with Types
```typescript
// ✅ Good: Destructure with types
interface Config {
  apiUrl: string;
  timeout: number;
  retries: number;
}

const { apiUrl, timeout, retries }: Config = getConfig();

// ✅ Good: Destructure with defaults
const { theme = "light", mode = "auto" } = userSettings;
```

## Checking Your Code

Before committing:
1. Run `npm run lint` and fix all warnings
2. Verify TypeScript compiles: `npx tsc --noEmit`
3. Test your changes locally
4. Check for unused imports and variables

## References
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [ESLint Documentation](https://eslint.org/docs/)
- [TypeScript Best Practices](https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html)
