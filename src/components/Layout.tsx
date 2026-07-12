import React, { useState, useEffect } from 'react';
import { Navbar } from './Navbar';

export function Layout({ children }: { children?: React.ReactNode }) {
  const [bgImage, setBgImage] = useState('/background.png');

  useEffect(() => {
    const handleScroll = () => {
      const aboutSection = document.getElementById('about');
      if (aboutSection && window.scrollY >= aboutSection.offsetTop - window.innerHeight / 2) {
        setBgImage('/other.png');
      } else {
        setBgImage('/background.png');
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-text-primary flex flex-col font-sans selection:bg-danger/30 selection:text-danger">
      {/* Main Background Image */}
      <div 
        className="fixed inset-0 pointer-events-none z-[-2] bg-cover bg-center bg-no-repeat transition-all duration-700 mix-blend-luminosity opacity-40"
        style={{ backgroundImage: `url(${bgImage})` }}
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
