import React from 'react';
import { PageTransition } from '@/components/PageTransition';
import { HudCard } from '@/components/ui/HudCard';
import { Download, Target, ChevronUp, Code, Skull, Activity, Shield, FileText } from 'lucide-react';
import { motion } from 'motion/react';

export function About({ id }: { id?: string }) {
  return (
    <PageTransition id={id} className="min-h-screen flex flex-col justify-center space-y-8 pb-12 pt-12">
      <div className="flex justify-between items-end border-b border-danger/30 pb-4">
        <div>
          <h1 className="font-display font-bold text-4xl tracking-widest text-white uppercase flex items-center gap-3">
            <Target className="w-8 h-8 text-danger" />
            About / Operator Profile
          </h1>
        </div>
        <div className="hidden md:flex font-mono text-xs tracking-widest text-text-muted gap-2 items-center">
          <span>23.5228° N, 77.8206° E</span>
          <Target className="w-4 h-4 text-danger/50" />
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Left Column: Profile Card */}
        <div className="lg:col-span-4 space-y-6">
          <HudCard title="ID: AP24-DEV" className="p-0 overflow-hidden flex flex-col h-full">
            <div className="relative aspect-square w-full bg-surface/50">
              <div className="absolute inset-0 bg-[url('/Profile2.webp')] bg-cover bg-center " />
              <div className="absolute inset-0 bg-danger/20 mix-blend-multiply" />
              <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
              <div className="absolute bottom-16 left-4 font-mono text-[10px] text-danger rotate-90 origin-left">OPERATOR.24</div>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h2 className="font-display font-bold text-3xl tracking-widest text-white">ASHWIN PILLAI</h2>
                <div className="text-danger font-mono text-sm tracking-widest">FULL STACK DEVELOPER</div>
              </div>

              <div className="space-y-3 font-mono text-xs tracking-widest text-text-muted">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="flex items-center gap-2"><Target className="w-3 h-3" /> CALLSIGN:</span>
                  <span className="text-white">CODE_ASH</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="flex items-center gap-2"><Shield className="w-3 h-3" /> ROLE:</span>
                  <span className="text-white">DEVELOPER</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="flex items-center gap-2"><Activity className="w-3 h-3" /> STATUS:</span>
                  <span className="text-success flex items-center gap-2">AVAILABLE <span className="w-1.5 h-1.5 bg-success rounded-full animate-pulse" /></span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="flex items-center gap-2"><Target className="w-3 h-3" /> LOCATION:</span>
                  <span className="text-white">INDIA</span>
                </div>
                <div className="flex justify-between">
                  <span className="flex items-center gap-2"><Target className="w-3 h-3" /> PROJECTS COMPLETED:</span>
                  <span className="text-white">10+</span>
                </div>
              </div>

              <a
                href="/Ashwin_Pillai_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="relative inline-flex items-center justify-center gap-2 w-full px-6 py-3 font-display font-semibold uppercase tracking-wider text-sm bg-surface border border-danger/30 text-danger hover:bg-danger/10 transition-colors duration-300"
              >
                <FileText className="w-4 h-4 mr-2" aria-hidden="true" /> Resume
              </a>
            </div>
          </HudCard>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-8 space-y-6">
          <HudCard title="MISSION BRIEF" variant="default" className="relative overflow-hidden group">
            <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-5 pointer-events-none group-hover:text-danger transition-colors">
              <Skull className="w-48 h-48" />
            </div>
            <div className="space-y-4 text-text-muted max-w-2xl relative z-10 leading-relaxed text-sm lg:text-base">
              <p>
                I build performant, scalable and immersive digital experiences. From full-stack web applications to AI-powered solutions, I love turning ideas into powerful products.
              </p>
              <p>
                Always learning. Always building. Always ready for the next mission.
              </p>
            </div>
            <div className="absolute bottom-4 right-4 font-mono text-[10px] text-white/20">0x582A0000</div>
          </HudCard>

          <HudCard title="SPECIALIZATIONS" variant="default" className='group'>
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
              {[
                { name: 'REACT', val: 95 },
                { name: 'REACT NATIVE', val: 90 },
                { name: 'NODE.JS', val: 85 },
                { name: 'PYTHON', val: 80 },
                { name: 'FIREBASE', val: 85 },
                { name: 'AI / ML', val: 75 },
              ].map((skill, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between font-mono text-xs tracking-widest">
                    <span className="text-white">{skill.name}</span>
                    <span className="text-danger">{skill.val}%</span>
                  </div>
                  <div className="h-1 bg-surface border border-white/10 relative overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.val}%` }}
                      transition={{ duration: 1, delay: 0.2 }}
                      viewport={{ once: true }}
                      className="absolute top-0 left-0 h-full bg-danger"
                    />
                  </div>
                </div>
              ))}
            </div>
          </HudCard>

          <div className="grid md:grid-cols-2 gap-6">
            <HudCard title="OPERATOR STATS" variant="default" className='group' >
              <div className="grid grid-cols-2 gap-4">
                <div className="border border-white/5 bg-surface/50 p-4 flex flex-col gap-2 items-center text-center">
                  <Target className="w-6 h-6 text-danger" />
                  <div className="text-2xl font-display font-bold text-white">10+</div>
                  <div className="text-[10px] font-mono tracking-widest text-text-muted">PROJECTS COMPLETED</div>
                </div>
                <div className="border border-white/5 bg-surface/50 p-4 flex flex-col gap-2 items-center text-center">
                  <ChevronUp className="w-6 h-6 text-danger" />
                  <div className="text-2xl font-display font-bold text-white">80+</div>
                  <div className="text-[10px] font-mono tracking-widest text-text-muted">SKILLS</div>
                </div>
                <div className="border border-white/5 bg-surface/50 p-4 flex flex-col gap-2 items-center text-center">
                  <Code className="w-6 h-6 text-danger" />
                  <div className="text-2xl font-display font-bold text-white">18K+</div>
                  <div className="text-[10px] font-mono tracking-widest text-text-muted">HOURS CODED</div>
                </div>
                <div className="border border-white/5 bg-surface/50 p-4 flex flex-col gap-2 items-center text-center">
                  <Skull className="w-6 h-6 text-danger" />
                  <div className="text-2xl font-display font-bold text-white">100%</div>
                  <div className="text-[10px] font-mono tracking-widest text-text-muted">MISSION FOCUSED</div>
                </div>
              </div>
            </HudCard>

            <HudCard title="EXPERIENCE TIMELINE" variant="default" className="overflow-hidden group">
              <div className="space-y-6 relative before:content-[''] before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-[1px] before:bg-danger/30">
                {[
                  { year: 'Apr 2026 - Apr 2026', role: 'Marketing Intern (Evaluation Phase)', company: 'Buzdealz Ventures Private Limited | 4 days', desc: 'Gained exposure to digital marketing workflows, communication, and teamwork.' },
                  { year: 'Mar 2025 - Mar 2025', role: 'FUNDRAISING INTERNSHIP', company: 'She Can Foundation', desc: '1 Week Virtual Charity Drive Internship.' },
                  { year: 'Jun 2023 - Jul 2023', role: 'DEVELOPER', company: 'Bharat Ratna Bhim Rao Ambedkar Institute of Telecom Training BRBRAITT', desc: 'Industrial Training in Computer Science & Information Technology ' },
                ].map((exp, i) => (
                  <div key={i} className="relative pl-6">
                    <div className="absolute left-[2px] top-1.5 w-2 h-2 bg-danger rounded-full shadow-[0_0_8px_rgba(255,77,77,0.8)]" />
                    <div className="text-[10px] font-mono tracking-widest text-danger mb-1">{exp.year}</div>
                    <div className="font-display font-bold text-white tracking-wider">{exp.role}</div>
                    <div className="text-xs font-mono text-text-muted mb-2">{exp.company}</div>
                    <p className="text-xs text-text-muted">{exp.desc}</p>
                  </div>
                ))}
              </div>
            </HudCard>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
