import { forwardRef } from "react";
import { cn } from "../../utils/cn";

const Card = forwardRef(
  ({ children, variant = "default", className, hover = true, ...props }, ref) => {
    const variants = {
      default: "card",
      glass: "card card--glass",
      dark: "card card--dark",
      gradient: "card gradient-border",
    };

    const hoverStyles = hover ? "hover:shadow-elevation-2 hover:border-line-strong" : "";

    return (
      <div
        ref={ref}
        className={cn(
          variants[variant],
          hoverStyles,
          "overflow-hidden",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

export const CardHeader = forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("px-6 py-4 border-b border-line", className)} {...props} />
));

CardHeader.displayName = "CardHeader";

export const CardTitle = forwardRef(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn("text-xl font-semibold text-ink", className)}
    {...props}
  />
));

CardTitle.displayName = "CardTitle";

export const CardDescription = forwardRef(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("mt-1 text-sm text-ink-muted", className)}
    {...props}
  />
));

CardDescription.displayName = "CardDescription";

export const CardContent = forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("px-6 py-4", className)} {...props} />
));

CardContent.displayName = "CardContent";

export const CardFooter = forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("px-6 py-4 border-t border-line bg-stone/50", className)}
    {...props}
  />
));

CardFooter.displayName = "CardFooter";

export default Card;