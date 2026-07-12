import React from 'react';
import { motion, HTMLMotionProps } from 'motion/react';
import { cn } from '@/lib/utils';

interface HudCardProps extends HTMLMotionProps<"div"> {
  title?: string;
  variant?: 'danger' | 'accent' | 'success' | 'warning' | 'default';
  children: React.ReactNode;
}

export function HudCard({ title, variant = 'danger', className, children, ...props }: HudCardProps) {
  const borderColor = {
    danger: 'border-danger/30',
    accent: 'border-accent/30',
    success: 'border-success/30',
    warning: 'border-warning/30',
    default: 'border-white/10',
  }[variant];

  const cornerColor = {
    danger: 'border-danger',
    accent: 'border-accent',
    success: 'border-success',
    warning: 'border-warning',
    default: 'border-white/50',
  }[variant];

  return (
    <motion.div 
      className={cn(
        'relative bg-surface/80 backdrop-blur-md border p-6',
        borderColor,
        className
      )}
      {...props}
    >
      {/* Corner Accents */}
      <div className={cn('absolute top-[-1px] left-[-1px] w-2 h-2 border-t-2 border-l-2 transition-all duration-300', cornerColor, 'group-hover:w-4 group-hover:h-4')} />
      <div className={cn('absolute bottom-[-1px] right-[-1px] w-2 h-2 border-b-2 border-r-2 transition-all duration-300', cornerColor, 'group-hover:w-4 group-hover:h-4')} />
      
      {title && (
        <div className="flex items-center gap-3 mb-4">
          <span className={cn('text-xs font-mono tracking-widest uppercase', `text-${variant === 'default' ? 'text-muted' : variant}`)}>
            // {title}
          </span>
          <div className="h-[1px] flex-grow bg-gradient-to-r from-white/10 to-transparent" />
        </div>
      )}
      
      {children}
    </motion.div>
  );
}
