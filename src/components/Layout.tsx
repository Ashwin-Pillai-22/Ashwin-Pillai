import React from 'react';
import { Navbar } from './Navbar';

export function Layout({ children }: { children?: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-text-primary flex flex-col font-sans selection:bg-danger/30 selection:text-danger">
      {/* Ambient background (CSS only — no image requests) */}
      <div
        className="fixed inset-0 pointer-events-none z-[-2] opacity-40"
        style={{
          background:
            'radial-gradient(circle at 20% 20%, rgba(255, 77, 77, 0.18), transparent 55%), radial-gradient(circle at 80% 0%, rgba(0, 229, 255, 0.12), transparent 50%), radial-gradient(circle at 50% 100%, rgba(255, 77, 77, 0.1), transparent 60%)',
        }}
      />

      {/* Dynamic Grid Background */}
      <div className="fixed inset-0 pointer-events-none z-[-1] opacity-20">
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      </div>

      {/* Edge Vignette */}
      <div className="fixed inset-0 pointer-events-none z-[-1] shadow-[inset_0_0_150px_rgba(0,0,0,0.9)]" />

      <Navbar />
      
      <main className="flex-grow pt-24 pb-12 px-6 lg:px-12 max-w-7xl mx-auto w-full flex flex-col gap-32">
        {children}
      </main>

      {/* Global Decorative HUD Elements */}
      <div className="fixed bottom-4 left-4 pointer-events-none font-mono text-[10px] text-danger/50 hidden md:block">
        SYS.REQ.0x00A4 // NORMAL
      </div>
      <div className="fixed bottom-4 right-4 pointer-events-none font-mono text-[10px] text-danger/50 hidden md:block">
        v2.4.0_BETA
      </div>
      <div className="fixed top-24 left-4 pointer-events-none w-1 h-32 border-l border-t border-b border-danger/20 hidden md:block" />
      <div className="fixed top-24 right-4 pointer-events-none w-1 h-32 border-r border-t border-b border-danger/20 hidden md:block" />
    </div>
  );
}
