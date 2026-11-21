import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--brand-gold)/0.45)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:-translate-y-px hover:shadow-[0_10px_28px_-10px_rgba(28,20,12,0.22),0_3px_10px_-3px_rgba(28,20,12,0.1),inset_0_1px_0_rgba(255,255,255,0.2)] active:translate-y-0 active:shadow-[0_2px_8px_-3px_rgba(28,20,12,0.16),inset_0_1px_0_rgba(255,255,255,0.12)]",
  {
    variants: {
      variant: {
        default:
           "bg-primary text-primary-foreground border border-primary-border shadow-[0_2px_10px_-4px_rgba(28,20,12,0.25),inset_0_1px_0_rgba(255,255,255,0.08)]",
        destructive:
          "bg-destructive text-destructive-foreground shadow-sm border border-destructive-border",
        outline:
          "border border-[hsl(var(--border))] bg-background/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] hover:border-[hsl(var(--brand-gold)/0.45)] hover:bg-[hsl(var(--brand-gold-soft)/0.35)]",
        secondary:
          "border bg-secondary text-secondary-foreground border-secondary-border shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] hover:border-[hsl(var(--brand-gold)/0.35)]",
        ghost: "border border-transparent hover:border-[hsl(var(--border))] hover:bg-accent/40 hover:shadow-none",
        link: "text-primary underline-offset-4 hover:underline shadow-none hover:shadow-none hover:translate-y-0",
      },
      size: {
        default: "min-h-9 px-4 py-2",
        sm: "min-h-8 rounded-md px-3 text-xs",
        lg: "min-h-10 rounded-md px-8",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
