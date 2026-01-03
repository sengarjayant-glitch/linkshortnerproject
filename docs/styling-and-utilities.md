# Styling & Utilities Guidelines

## Overview
This project uses **Tailwind CSS** for all styling with utility-first CSS patterns. Additional tools enhance the developer experience and component flexibility.

## Styling Stack

- **Framework**: Tailwind CSS v4
- **Utility Merging**: `tailwind-merge` for safe class composition
- **Class Composition**: `clsx` for conditional class naming
- **Icons**: Lucide React for consistent icon library
- **Components**: Class Variance Authority (CVA) for variant-based component styling

## Key Principles

### 1. Utility-First Approach
- Build components using Tailwind utility classes directly
- Avoid creating custom CSS whenever possible
- Leverage Tailwind's comprehensive utility library

### 2. Safe Class Merging
- Always use the `cn()` utility function from `lib/utils.ts` when composing multiple classes
- This safely merges and deduplicates Tailwind classes using `clsx` and `tailwind-merge`
- Prevents style conflicts from overriding Tailwind defaults

### 3. Responsive Design
- Use Tailwind's responsive prefixes (`sm:`, `md:`, `lg:`, `xl:`)
- Mobile-first approach: define base styles for mobile, then layer responsive overrides
- Common breakpoints: `sm` (640px), `md` (768px), `lg` (1024px), `xl` (1280px)

### 4. Dark Mode Support
- Use `dark:` prefix for dark mode specific styles
- Both light and dark variants should be implemented for UI consistency
- Test components in both light and dark themes

## Common Patterns

### Using the `cn()` Utility Function
```typescript
import { cn } from "@/lib/utils";

export function Button({ className, ...props }) {
  return (
    <button
      className={cn(
        "px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700",
        className
      )}
      {...props}
    />
  );
}
```

### Conditional Classes with `clsx`
```typescript
import { cn } from "@/lib/utils";

export function Card({ variant, children }) {
  return (
    <div
      className={cn(
        "p-6 rounded-lg border",
        {
          "border-gray-200 bg-white": variant === "default",
          "border-blue-500 bg-blue-50": variant === "highlight",
          "dark:border-gray-700 dark:bg-gray-800": true,
        }
      )}
    >
      {children}
    </div>
  );
}
```

### Icons with Lucide React
```typescript
import { CheckCircle, AlertCircle, Loader } from "lucide-react";

export function StatusIndicator({ status }) {
  const icons = {
    success: <CheckCircle className="w-5 h-5 text-green-600" />,
    error: <AlertCircle className="w-5 h-5 text-red-600" />,
    loading: <Loader className="w-5 h-5 text-blue-600 animate-spin" />,
  };
  return icons[status];
}
```

### Component Variants with CVA
```typescript
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "px-4 py-2 rounded font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "bg-blue-600 text-white hover:bg-blue-700",
        outline: "border border-gray-300 text-gray-700 hover:bg-gray-50",
        ghost: "text-gray-700 hover:bg-gray-100",
      },
      size: {
        sm: "px-2 py-1 text-sm",
        md: "px-4 py-2 text-base",
        lg: "px-6 py-3 text-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

interface ButtonProps extends VariantProps<typeof buttonVariants> {
  children: React.ReactNode;
}

export function Button({ variant, size, children }: ButtonProps) {
  return (
    <button className={buttonVariants({ variant, size })}>
      {children}
    </button>
  );
}
```

## Best Practices

- ✅ Use `cn()` function for all dynamic class composition
- ✅ Keep responsive design mobile-first
- ✅ Test dark mode implementations
- ✅ Use semantic Tailwind colors for consistency
- ✅ Leverage CVA for reusable component variants
- ❌ Don't use inline `style` attributes for styling
- ❌ Don't create custom CSS files instead of Tailwind utilities
- ❌ Don't forget dark mode when implementing new components

## File Structure
- Global styles: `app/globals.css`
- Utility functions: `lib/utils.ts`
- Components: `components/` (if created)
