import React, { useState } from 'react';
import { PageTransition } from '@/components/PageTransition';
import { HudButton } from '@/components/ui/HudButton';
import { HudCard } from '@/components/ui/HudCard';
import { Crosshair, Shield, Activity, ChevronRight, Terminal } from 'lucide-react';
import { motion } from 'motion/react';



export function Home({ id }: { id?: string }) {

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const handleClick = (e: React.MouseEvent<HTMLElement>, path: string) => {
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
    <PageTransition id={id} className="min-h-screen flex-grow flex flex-col justify-center gap-12 py-12">
      {/* Hero Section */}
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-danger font-mono text-sm tracking-widest">
              <Crosshair className="w-4 h-4" />
              <span>PLAYER FOR HIRE // 0x01</span>
            </div>

            <h1 className="font-display font-bold text-6xl md:text-8xl leading-none tracking-tight text-white glitch-text" data-text="ASHWIN PILLAI">
              ASHWIN PILLAI<br />
              {/* <span className="text-danger">HIGHER</span> */}
            </h1>

            <div className="flex items-center gap-4 text-text-muted font-mono text-sm tracking-widest uppercase">
              <span>Developer</span>
              <span className="w-1.5 h-1.5 rounded-full bg-danger" />
              <span>Designer</span>
              <span className="w-1.5 h-1.5 rounded-full bg-danger" />
              <span>Problem Solver</span>
            </div>

            <p className="text-text-muted max-w-md text-lg leading-relaxed">
              I'm a passionate full-stack & python developer who lives for the thrill of building. Always improving. Always grinding.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">

            <HudButton variant="primary" onClick={(e) => { handleClick(e, '#projects'); }}>
              View My Work <ChevronRight className="w-4 h-4 ml-1" />
            </HudButton>
            <HudButton variant="secondary" onClick={(e) => { handleClick(e, '#about') }}>
              About Me
            </HudButton>
          </div>
        </div>

        {/* Right side visual placeholder / image container */}
        <div className="relative w-full aspect-square md:aspect-[4/5] max-w-md lg:max-w-lg mx-auto xl:ml-auto hud-border bg-surface/40 overflow-hidden group">
          <img
            src="/Profile1.webp"
            srcSet="/Profile1-480.webp 480w, /Profile1-720.webp 720w, /Profile1.webp 1000w"
            sizes="(min-width: 1024px) 512px, (min-width: 768px) 448px, calc(100vw - 48px)"
            alt="Ashwin Pillai"
            width={1000}
            height={1333}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 grayscale group-hover:grayscale-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-danger/10 mix-blend-color-burn pointer-events-none" />

          {/* HUD Overlays on Image */}
          <div className="absolute top-4 right-4 flex flex-col gap-2">
            <div className="w-8 h-8 border border-danger/40 flex items-center justify-center backdrop-blur-sm">
              <Terminal className="w-4 h-4 text-danger" />
            </div>
          </div>
          <div className="absolute bottom-6 right-6">
            <HudCard variant="danger" className="py-3 px-4 bg-background/90">
              <div className="flex items-center gap-4">
                <div>
                  <div className="text-[10px] text-text-muted font-mono tracking-widest">CURRENT STATUS</div>
                  <div className="text-success font-display font-bold text-xl tracking-wider">AVAILABLE</div>
                </div>
                <Activity className="w-6 h-6 text-success" />
              </div>
            </HudCard>
          </div>
        </div>
      </div>


      {/* Stats / Quick Info */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-auto">
        {[
          { label: 'K/D RATIO (BUGS)', value: '2.45', icon: Crosshair },
          { label: 'COMMITS PUSHED', value: '100+', icon: Shield },
          { label: 'PROJECTS', value: '10+', icon: Activity },
          { label: 'WIN RATE', value: '68%', icon: Terminal },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + (i * 0.1) }}
            className="hud-box p-4 flex flex-col gap-2 group cursor-default"
          >
            <div className="flex justify-between items-start">
              <stat.icon className="w-5 h-5 text-text-muted group-hover:text-danger transition-colors" />
              <div className="w-1.5 h-1.5 bg-danger/30 group-hover:bg-danger transition-colors" />
            </div>
            <div className="mt-2">
              <div className="text-[10px] text-text-muted font-mono tracking-widest uppercase">{stat.label}</div>
              <div className="text-2xl font-display font-bold text-danger group-hover:text-white transition-colors">{stat.value}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </PageTransition>
  );
}
