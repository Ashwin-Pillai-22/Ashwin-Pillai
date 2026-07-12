import React from 'react';
import { motion, HTMLMotionProps } from 'motion/react';
import { cn } from '@/lib/utils';
interface HudButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  children: React.ReactNode;
}

export const HudButton = React.forwardRef<HTMLButtonElement, HudButtonProps>(
  ({ className, variant = 'primary', children, ...props }, ref) => {
    const baseClasses = "relative inline-flex items-center justify-center font-display font-semibold uppercase tracking-wider text-sm transition-all duration-300 group overflow-hidden px-6 py-3";

    const variants = {
      primary: "bg-danger text-surface hover:bg-danger/90",
      secondary: "bg-surface border border-danger/30 text-danger hover:bg-danger/10",
      outline: "bg-transparent border-2 border-danger text-danger hover:bg-danger hover:text-surface",
      ghost: "bg-transparent text-text-muted hover:text-danger",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(baseClasses, variants[variant], className)}
        {...props}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>

        {variant !== 'ghost' && (
          <span className="absolute inset-0 block bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
        )}

        {/* Subtle corner ticks for non-primary buttons */}
        {variant === 'secondary' && (
          <>
            <span className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-danger" />
            <span className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-danger" />
          </>
        )}
        
      </motion.button>
    );
  }
);

HudButton.displayName = "HudButton";
