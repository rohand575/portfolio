import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50 select-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        accent:
          "bg-accent text-accent-foreground shadow-[0_1px_0_0_rgba(255,255,255,0.25)_inset] hover:brightness-105 hover:shadow-glow active:scale-[0.98]",
        primary:
          "bg-foreground text-background hover:opacity-90 active:scale-[0.98]",
        secondary:
          "bg-card text-foreground border border-border hover:border-border-strong hover:bg-elevated active:scale-[0.98]",
        outline:
          "border border-border-strong text-foreground hover:bg-card hover:border-accent/40 active:scale-[0.98]",
        ghost: "text-muted hover:text-foreground hover:bg-card",
        link: "text-accent-strong underline-offset-4 hover:underline rounded-none px-0",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-5 text-sm",
        lg: "h-13 px-7 text-[0.95rem]",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "secondary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";
