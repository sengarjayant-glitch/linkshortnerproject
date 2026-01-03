# shadcn/ui Component Guidelines

## Overview

All UI elements in this project are built using **shadcn/ui components**. No custom components should be created. shadcn/ui provides a comprehensive set of accessible, well-designed components that integrate seamlessly with Tailwind CSS and our styling system.

## Core Principles

### 1. Use shadcn/ui First
- **Never create custom components** for UI elements already available in shadcn/ui
- Check the [shadcn/ui component library](https://ui.shadcn.com) before building anything
- If a component doesn't exist, discuss with the team before creating a custom solution

### 2. Composition Over Customization
- Combine shadcn/ui components to create complex UIs
- Use slots and composition patterns to extend functionality
- Maintain consistency with the design system

### 3. Styling Components
- Use Tailwind CSS with `cn()` utility for all styling
- Override shadcn/ui component styles using the `className` prop
- Never use inline styles or custom CSS

### 4. Accessibility
- shadcn/ui components are built with accessibility in mind
- Maintain proper ARIA attributes and semantic HTML
- Test keyboard navigation and screen readers

## Common shadcn/ui Components

### Forms
- `Button` - Primary call-to-action elements
- `Input` - Text inputs
- `Label` - Form labels
- `Checkbox` - Checkboxes
- `Select` - Dropdown selections
- `Textarea` - Multi-line text input
- `Form` - Form wrapper with validation
- `FormField` - Individual form field management

### Layout & Navigation
- `Card` - Container for grouped content
- `Dialog` - Modal dialogs
- `Drawer` - Side drawer for mobile-friendly navigation
- `Sheet` - Sliding panel
- `Tabs` - Tab navigation
- `Breadcrumb` - Navigation breadcrumb

### Data Display
- `Table` - Data table
- `Badge` - Status indicators
- `Avatar` - User avatars
- `Progress` - Progress bars
- `Skeleton` - Loading placeholders

### Feedback
- `Toast` - Notifications (via `sonner` integration)
- `Alert` - Alert messages
- `AlertDialog` - Confirmation dialogs
- `Tooltip` - Helpful tooltips

### Utilities
- `Separator` - Visual divider
- `Popover` - Floating content
- `DropdownMenu` - Dropdown menus

## Installation & Setup

### Adding a New Component
```bash
npx shadcn-ui@latest add [component-name]
```

This command:
1. Creates the component in `components/ui/[component-name].tsx`
2. Installs required dependencies
3. Adds necessary imports to `tsconfig.json`

### Component Locations
```
components/
├── ui/
│   ├── button.tsx          # shadcn/ui components
│   ├── card.tsx
│   ├── dialog.tsx
│   └── ...                 # Other shadcn/ui components
├── MyCustomComponent.tsx   # Only for composition/wrappers
└── ...
```

## Usage Patterns

### Basic Component Usage
```tsx
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function Dashboard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Dashboard</CardTitle>
      </CardHeader>
      <CardContent>
        <Button onClick={() => alert('Clicked!')}>
          Click Me
        </Button>
      </CardContent>
    </Card>
  )
}
```

### Styling with cn()
```tsx
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function CustomButton() {
  return (
    <Button
      className={cn(
        'bg-blue-600 hover:bg-blue-700',
        'rounded-lg px-6 py-3'
      )}
    >
      Styled Button
    </Button>
  )
}
```

### Form Usage
```tsx
import { Form, FormControl, FormField, FormItem, FormLabel } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useForm } from 'react-hook-form'

export function LoginForm() {
  const form = useForm()

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="you@example.com" {...field} />
              </FormControl>
            </FormItem>
          )}
        />
        <Button type="submit">Submit</Button>
      </form>
    </Form>
  )
}
```

### Dialog/Modal
```tsx
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

export function ConfirmDialog() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Dialog</Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Are you sure?</DialogTitle>
            <DialogDescription>
              This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-4">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setOpen(false)}>
              Confirm
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
```

## Button Variants

shadcn/ui buttons support multiple variants:

```tsx
<Button variant="default">Default</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="destructive">Delete</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>
<Button disabled>Disabled</Button>
```

## Theme & Dark Mode

- shadcn/ui components automatically support light and dark modes
- Theme is controlled by the `dark` class on the root element
- No additional configuration needed

## Best Practices

✅ **DO:**
- Use shadcn/ui components for all UI elements
- Compose complex UIs from shadcn/ui building blocks
- Use `cn()` for safe class composition
- Maintain TypeScript types for all props
- Test components in both light and dark modes

❌ **DON'T:**
- Create custom components that replicate shadcn/ui functionality
- Use inline styles instead of Tailwind classes
- Ignore accessibility features
- Override component behavior in unsupported ways
- Mix different component libraries

## Troubleshooting

### Component Not Found
Ensure the component is installed:
```bash
npx shadcn-ui@latest add [component-name]
```

### Styling Not Applied
- Check that `cn()` is imported from `@/lib/utils`
- Verify Tailwind CSS is properly configured
- Use browser DevTools to inspect applied classes

### Dark Mode Not Working
- Verify `dark` class is on the root `<html>` element
- Check `tailwind.config.ts` darkMode setting
- Clear browser cache and rebuild

## Resources

- [shadcn/ui Documentation](https://ui.shadcn.com)
- [shadcn/ui GitHub](https://github.com/shadcn-ui/ui)
- [Radix UI (underlying library)](https://www.radix-ui.com)
- [Tailwind CSS](https://tailwindcss.com)

---

**Last Updated**: January 2, 2026  
**Status**: Active
