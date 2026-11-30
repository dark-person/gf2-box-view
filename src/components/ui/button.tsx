import { cva, type VariantProps } from "class-variance-authority"
import { forwardRef, type ButtonHTMLAttributes } from "react"
import { cn } from "../../lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#101318] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-amber-400 text-[#17130b] hover:bg-amber-300",
        secondary: "border border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.09]",
        ghost: "text-zinc-400 hover:bg-white/[0.08] hover:text-white",
      },
      size: {
        default: "h-10 px-4 py-2",
        icon: "h-9 w-9",
        control: "h-9 w-9 text-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ className, size, variant, ...props }, ref) => (
  <button className={cn(buttonVariants({ className, size, variant }))} ref={ref} {...props} />
))
Button.displayName = "Button"

export { Button, buttonVariants }
