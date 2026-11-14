import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Crosshair, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  { path: '#home', label: 'Home' },
  { path: '#about', label: 'About' },
  { path: '#skills', label: 'Skills' },
  { path: '#projects', label: 'Projects' },
  { path: '#contact', label: 'Contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Scroll spy without reading layout on every scroll event (avoids forced reflow).
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const link = navLinks.find((l) => l.path === `#${entry.target.id}`);
            if (link) setActiveSection(link.path);
          }
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );

    navLinks.forEach((link) => {
      const section = document.querySelector(link.path);
      if (section) observer.observe(section);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const section = document.querySelector(path);
    if (section) {
      window.scrollTo({
        top: (section as HTMLElement).offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b',
          isScrolled
            ? 'bg-background/80 backdrop-blur-md border-danger/20 py-3'
            : 'bg-transparent border-transparent py-5'
        )}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#home" onClick={(e) => handleClick(e, '#home')} className="flex items-center gap-2 group">
            <Crosshair className="w-6 h-6 text-danger group-hover:rotate-90 transition-transform duration-500" />
            <span className="font-display font-bold text-xl tracking-widest text-text-primary">
              PORTFOLIO<span className="text-danger">.</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.path;
              return (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => handleClick(e, link.path)}
                  className={cn(
                    'font-mono text-sm uppercase tracking-widest transition-colors duration-300 relative py-2',
                    isActive ? 'text-danger' : 'text-text-muted hover:text-text-primary'
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-danger"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="hidden md:block">
            <div className="flex items-center gap-2 border border-danger/30 bg-danger/5 px-4 py-1.5 rounded-sm">
              <div className="w-2 h-2 rounded-full bg-danger animate-pulse" />
              <span className="font-mono text-xs text-danger tracking-widest">ONLINE</span>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            className="md:hidden text-text-primary hover:text-danger transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl border-b border-danger/20 pt-24 px-6 md:hidden"
          >
            <nav className="flex flex-col gap-6">
              {navLinks.map((link) => {
                const isActive = activeSection === link.path;
                return (
                  <a
                    key={link.path}
                    href={link.path}
                    onClick={(e) => handleClick(e, link.path)}
                    className={cn(
                      'font-display text-2xl uppercase tracking-widest transition-colors duration-300',
                      isActive ? 'text-danger' : 'text-text-muted hover:text-text-primary'
                    )}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
