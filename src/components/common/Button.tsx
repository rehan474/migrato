import { forwardRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-300 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-green-600 text-white shadow-card hover:bg-green-700 hover:-translate-y-0.5 hover:shadow-cardHover",
        secondary: "bg-white text-navy-600 border-2 border-navy-600 hover:bg-navy-600 hover:text-white",
        ghost: "text-navy-600 hover:bg-navy-50",
        outlineLight: "border-2 border-white/60 text-white hover:bg-white hover:text-navy-600",
      },
      size: {
        md: "h-12 px-6 text-sm",
        lg: "h-14 px-8 text-base",
        sm: "h-10 px-4 text-sm",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  as?: "button" | "a";
  href?: string;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, as = "button", href, children, ...props }, ref) => {
    if (as === "a" && href) {
      return (
        <a
          href={href}
          className={cn(buttonVariants({ variant, size }), className)}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      );
    }
    return (
      <button ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props}>
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
