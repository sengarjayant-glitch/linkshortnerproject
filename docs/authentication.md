# Authentication Guidelines

## Overview
All authentication in this project is handled exclusively by **Clerk**. No alternative authentication methods should be implemented or used under any circumstances.

## Key Principles

### 1. Clerk as Single Source of Truth
- Clerk is the **only** authentication provider for this application
- All user authentication, session management, and user data should flow through Clerk
- Never implement custom auth solutions, alternative providers, or auth workarounds

### 2. Protected Routes
- The `/dashboard` route is a **protected route** and requires users to be authenticated
- Users must be logged in via Clerk to access `/dashboard`
- If an unauthenticated user attempts to access `/dashboard`, they should be redirected to sign in

### 3. Homepage Route Rules
- The homepage `/` is accessible to both authenticated and unauthenticated users
- **Redirect Rule**: If a **logged-in user** accesses the homepage, they must be automatically redirected to `/dashboard`
- Unauthenticated users can view the homepage normally

### 4. Sign In & Sign Up Modal Behavior
- All Clerk sign-in and sign-up flows must launch as **modals**, not full-page redirects
- This provides a seamless user experience without navigation away from the current page
- Use Clerk's built-in modal components (`SignInButton`, `SignUpButton`) with modal configuration

## Implementation Checklist

- [ ] Use `ClerkProvider` at the root layout level
- [ ] Use `SignedIn` and `SignedOut` components to conditionally render content
- [ ] Implement `UserButton` component for authenticated users
- [ ] Set up `auth()` middleware or route protection for `/dashboard`
- [ ] Configure sign in/sign up buttons to open as modals
- [ ] Implement redirect logic on homepage for logged-in users
- [ ] Never store authentication state outside of Clerk's context
- [ ] Use Clerk's session management for protected API routes

## Common Patterns

### Protecting a Route
```typescript
// Use middleware or route-level protection
import { auth } from "@clerk/nextjs/server";

export default async function DashboardPage() {
  const { userId } = await auth();
  if (!userId) {
    redirect("/");
  }
  // Route content
}
```

### Conditional Rendering Based on Auth State
```typescript
import { SignedIn, SignedOut, SignInButton } from "@clerk/nextjs";

export default function Component() {
  return (
    <>
      <SignedOut>
        <SignInButton mode="modal" />
      </SignedOut>
      <SignedIn>
        {/* Protected content */}
      </SignedIn>
    </>
  );
}
```

### Redirecting Logged-In Users from Homepage
```typescript
// In app/page.tsx root layout or page component
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function Home() {
  const { userId } = await auth();
  if (userId) {
    redirect("/dashboard");
  }
  // Render homepage content for unauthenticated users
}
```

## References
- [Clerk Documentation](https://clerk.com/docs)
- [Clerk + Next.js Integration](https://clerk.com/docs/quickstarts/nextjs)
