import React from "react";
import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { cn } from "../lib/utils";

type Variant = "default" | "ghost";

const base = "inline-flex items-center justify-center rounded-md px-3 py-1.5 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";
const variants: Record<Variant, string> = {
  default: "bg-primary text-primary-foreground hover:opacity-95",
  ghost: "bg-transparent text-primary hover:bg-muted",
};

export function SignInButtonUI({
  children = "Sign in",
  variant = "default",
}: {
  children?: React.ReactNode;
  variant?: Variant;
}) {
  return (
    <SignInButton mode="modal">
      <button type="button" className={cn(base, variants[variant])}>
        {children}
      </button>
    </SignInButton>
  );
}

export function SignUpButtonUI({
  children = "Sign up",
  variant = "default",
}: {
  children?: React.ReactNode;
  variant?: Variant;
}) {
  return (
    <SignUpButton mode="modal">
      <button type="button" className={cn(base, variants[variant])}>
        {children}
      </button>
    </SignUpButton>
  );
}

export default SignUpButtonUI;
