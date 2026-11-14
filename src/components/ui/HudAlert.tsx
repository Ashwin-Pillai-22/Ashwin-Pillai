import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, X, AlertTriangle, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { HudButton } from './HudButton';

interface HudAlertProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
  type?: 'success' | 'warning' | 'danger' | 'info';
}

export function HudAlert({ isOpen, onClose, title, message, type = 'info' }: HudAlertProps) {
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000); // auto close after 5 seconds
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  const Icon = type === 'success' ? CheckCircle : type === 'warning' ? AlertTriangle : Terminal;
  
  const borderColor = {
    success: 'border-success/30',
    warning: 'border-warning/30',
    danger: 'border-danger/30',
    info: 'border-accent/30',
  }[type];

  const textColor = {
    success: 'text-success',
    warning: 'text-warning',
    danger: 'text-danger',
    info: 'text-accent',
  }[type];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none">
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(4px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className="absolute inset-0 bg-background/60 pointer-events-auto"
            onClick={onClose}
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
            className="relative pointer-events-auto w-full max-w-md mx-4"
          >
            <div className={cn("relative bg-surface/95 backdrop-blur-xl border p-1 shadow-[0_0_50px_rgba(0,0,0,0.8)]", borderColor)}>
              <div className={cn("absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2", textColor)} />
              <div className={cn("absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2", textColor)} />
              <div className={cn("absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2", textColor)} />
              <div className={cn("absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2", textColor)} />

              <div className="border border-white/10 p-6 relative overflow-hidden bg-background/50">
                {/* scanline */}
                <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] pointer-events-none opacity-50" />
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
                    <div className="flex items-center gap-3">
                      <div className={cn("w-10 h-10 flex items-center justify-center bg-surface border", borderColor, textColor)}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-[10px] font-mono tracking-widest text-text-muted">SYSTEM NOTIFICATION</div>
                        <h3 className={cn("font-display font-bold tracking-widest text-lg uppercase glow-text", textColor)}>
                          {title}
                        </h3>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={onClose}
                      aria-label="Close notification"
                      className="text-text-muted hover:text-white transition-colors"
                    >
                      <X className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </div>
                  
                  <div className="font-mono text-sm text-text-muted leading-relaxed mb-8 border-l-2 border-white/10 pl-4 relative">
                    <div className={cn("absolute top-0 -left-[2px] w-[2px] h-4", textColor)} />
                    {message}
                  </div>
                  
                  <div className="flex justify-end">
                    <HudButton 
                      variant="outline" 
                      onClick={onClose} 
                      className={cn("text-xs px-4 py-2 !border-current hover:!bg-current hover:!text-surface", textColor)}
                    >
                      ACKNOWLEDGE
                    </HudButton>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
