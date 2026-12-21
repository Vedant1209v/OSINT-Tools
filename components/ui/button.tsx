import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none",
          variant === "primary" &&
            "bg-gradient-to-r from-primary to-secondary text-background shadow-glow hover:opacity-90",
          variant === "secondary" &&
            "bg-accent text-white shadow-glow-violet hover:opacity-90",
          variant === "outline" &&
            "border border-white/15 text-slate-200 hover:border-primary/50 hover:text-primary",
          variant === "ghost" &&
            "text-slate-300 hover:bg-white/5 hover:text-primary",
          size === "sm" && "px-3 py-1.5 text-xs",
          size === "md" && "px-4 py-2.5 text-sm",
          size === "lg" && "px-6 py-3 text-base",
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
