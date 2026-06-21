import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-body font-bold transition-all active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50",
  {
    variants: {
      variant: {
        /** primary gold gradient CTA with glow */
        gold: "bg-gold-grad text-night shadow-gold",
        /** outline pill on cream surfaces */
        outline: "border-[1.5px] border-night/15 bg-white text-night shadow-card",
        /** gold-outline (e.g. call button) */
        goldOutline: "border-[1.5px] border-gold bg-white text-gold",
        /** muted outline used for offline reader "จองคิว" */
        muted: "border-[1.5px] border-muted text-muted",
        ghost: "text-night hover:bg-night/5",
      },
      size: {
        default: "h-[54px] rounded-2xl px-5 text-[17px]",
        sm: "h-9 rounded-xl px-3 text-xs",
        pill: "h-auto rounded-xl px-3 py-[9px] text-xs",
        icon: "h-[54px] w-[54px] rounded-2xl",
      },
    },
    defaultVariants: {
      variant: "gold",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  ),
);
Button.displayName = "Button";

export { Button, buttonVariants };
