import React from 'react';
import { PageTransition } from '@/components/PageTransition';
import { HudCard } from '@/components/ui/HudCard';
import { Search, Filter, Plus, Target, Check, Pause, Activity, Shield, Hexagon, ArrowUpRight } from 'lucide-react';
import { HudButton } from '@/components/ui/HudButton';
import { motion } from 'motion/react';

const projects = [
  {
    title: 'Water Dispenser with Object Detection',
    category: 'IoT | Embedded Machine Learning | Computer Vision',
    desc: 'An AI-powered IoT water dispenser that uses an ESP32-CAM and embedded machine learning to accurately detect cups and dispense water only when a cup is present.',
    status: 'COMPLETED',
    progress: 100,
    completed: 'May, 2024',
    team: 5,
    icon: Check,
    color: 'success',
    link:'https://github.com/Ashwin-Pillai-22'
  },
  {
    title: 'Hire IQ',
    category: 'Full-Stack Development | Artificial Intelligence | EdTech',
    desc: 'Built a full-stack AI-powered interview preparation platform with React, FastAPI, Firebase, and Ollama, featuring mock interviews, DSA practice, secure authentication, and personalized interview feedback.',
    status: 'COMPLETED',
    progress: 100,
    completed: 'May, 2026',
    team: 6,
    icon: Check,
    color: 'success',
    link:'https://github.com/Ashwin-Pillai-22/HireIQ'
  },
  {
    title: 'Task Knight',
    category: 'Mobile App Development | Productivity | Gamification',
    desc: 'Developed a gamified productivity app that transforms daily tasks into quests, allowing users to manage tasks, earn XP, and track progress through an engaging, game-inspired experience.',
    status: 'ON HOLD',
    since: 'Jan, 2026',
    progress: 67,
    due: 'TBD (To Be Determined)',
    team: 1,
    icon: Activity,
    color: 'warning',
    link:'https://github.com/Ashwin-Pillai-22/Task-Knight'
  },
  {
    title: 'Depression Detection',
    category: 'Machine Learning | Healthcare AI | Data Science',
    desc: 'Developed a machine learning-based depression detection system that analyzes user input to predict potential signs of depression through data preprocessing, supervised learning, and real-time prediction.',
    status: 'COMPLETED',
    progress: 100,
    completed: 'July 2025',
    team: 2,
    icon: Check,
    color: 'success',
    link:'https://github.com/Ashwin-Pillai-22/depression-detection'
  },
  {
    title: 'YT Downloader',
    category: 'Developer Tools | Multimedia | Video & Audio Downloading',
    desc: 'A local YouTube video & audio downloader with quality selection, MP3/M4A extraction, and real-time download progress.',
    status: 'COMPLETED',
    progress: 100,
    completed: 'Nov, 2026',
    team: 1,
    icon: Hexagon,
    color: 'success',
    link:'https://github.com/Ashwin-Pillai-22/YT-downloader'
  },
  {
    title: 'Snake Water Gun Game',
    category: 'Game Development | Python | GUI Development',
    desc: 'Developed a Snake-Water-Gun game using Python and Tkinter, featuring an interactive GUI where players compete against the computer.',
    status: 'COMPLETED',
    progress: 100,
    completed: 'Nov, 2024',
    team: 1,
    icon: Hexagon,
    color: 'success',
    link:'https://github.com/Ashwin-Pillai-22/Snake_Water_Gun_Game'
  },
];

export function Projects({ id }: { id?: string }) {
  return (
    <PageTransition id={id} className="min-h-screen flex flex-col justify-center space-y-8 pb-12 pt-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-danger/30 pb-4">
        <div>
          <h1 className="font-display font-bold text-4xl tracking-widest text-white uppercase flex items-center gap-3">
            // PROJECTS
          </h1>
          <p className="text-text-muted font-mono text-sm mt-2">Manage and monitor all active projects.</p>
        </div>
        
        {/* <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input 
              type="text" 
              placeholder="Search projects..." 
              className="bg-surface/50 border border-white/10 pl-9 pr-4 py-2 text-sm font-mono text-white focus:outline-none focus:border-danger/50 transition-colors w-64"
            />
          </div>
          <HudButton variant="secondary" className="px-4 py-2">
            <Filter className="w-4 h-4 mr-2" /> FILTER
          </HudButton>
          <HudButton variant="outline" className="px-4 py-2 text-xs">
            <Plus className="w-4 h-4 mr-2" /> NEW PROJECT
          </HudButton>
        </div> */}
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <HudCard variant="default" className="py-4 px-6 flex items-center gap-6">
          <div className="w-12 h-12 rounded-full border border-danger/30 flex items-center justify-center bg-danger/5">
            <Shield className="w-6 h-6 text-danger" />
          </div>
          <div>
            <div className="text-[10px] font-mono tracking-widest text-text-muted">TOTAL PROJECTS</div>
            <div className="text-3xl font-display font-bold text-white">12</div>
          </div>
        </HudCard>
        <HudCard variant="default" className="py-4 px-6 flex items-center gap-6">
          <div className="w-12 h-12 rounded-full border border-success/30 flex items-center justify-center bg-success/5">
            <Activity className="w-6 h-6 text-success" />
          </div>
          <div>
            <div className="text-[10px] font-mono tracking-widest text-text-muted">ACTIVE PROJECTS</div>
            <div className="text-3xl font-display font-bold text-white">2</div>
          </div>
        </HudCard>
        <HudCard variant="default" className="py-4 px-6 flex items-center gap-6">
          <div className="w-12 h-12 rounded-full border border-warning/30 flex items-center justify-center bg-warning/5">
            <Check className="w-6 h-6 text-warning" />
          </div>
          <div>
            <div className="text-[10px] font-mono tracking-widest text-text-muted">COMPLETED</div>
            <div className="text-3xl font-display font-bold text-white">10</div>
          </div>
        </HudCard>
        <HudCard variant="default" className="py-4 px-6 flex items-center gap-6">
          <div className="w-12 h-12 rounded-full border border-danger/30 flex items-center justify-center bg-danger/5 text-danger">
            <Pause className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] font-mono tracking-widest text-text-muted">ON HOLD</div>
            <div className="text-3xl font-display font-bold text-white">2</div>
          </div>
        </HudCard>
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <HudCard key={i} variant="default" className="group flex flex-col hover:border-white/30 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2 text-[10px] font-mono tracking-widest uppercase">
                <span className={`w-1.5 h-1.5 rounded-full bg-${project.color}`} />
                <span className={`text-${project.color}`}>{project.status}</span>
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit GitHub profile for ${project.title}`}
                title="Visit GitHub profile"
                className="text-text-muted hover:text-danger transition-colors"
              >
                <ArrowUpRight className="w-5 h-5" />
              </a>
            </div>

            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-xl font-display font-bold text-white tracking-widest">{project.title}</h2>
                <p className="text-xs font-mono text-text-muted mt-1">{project.category}</p>
              </div>
              <project.icon className={`w-10 h-10 text-${project.color} opacity-50`} />
            </div>

            <p className="text-sm text-text-muted mb-8 grow">{project.desc}</p>

            {project.status === 'ACTIVE' ? (
              <div className="space-y-2 mb-6">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-text-muted">PROGRESS</span>
                  <span className="text-white">{project.progress}%</span>
                </div>
                <div className="h-1 bg-surface border border-white/10 w-full relative overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${project.progress}%` }}
                    transition={{ duration: 1, delay: 0.2 }}
                    viewport={{ once: true }}
                    className={`absolute top-0 left-0 h-full bg-${project.color}`} 
                  />
                </div>
              </div>
            ) : (
               <div className="flex justify-between text-xs font-mono mb-6 border-b border-white/10 pb-4">
                  <span className="text-text-muted">{project.status === 'COMPLETED' ? 'COMPLETED ON' : 'ON HOLD SINCE'}</span>
                  <span className={`text-${project.color}`}>◆ {project.completed || project.since}</span>
               </div>
            )}

            <div className="flex justify-between text-xs font-mono text-text-muted border-t border-white/10 pt-4 mt-auto">
              <span className="flex items-center gap-2">
                <Target className="w-3 h-3" /> Due: {project.due || '-'}
              </span>
              <span className="flex items-center gap-2">
                <Shield className="w-3 h-3" /> Team: {project.team}
              </span>
            </div>
          </HudCard>
        ))}
      </div>
    </PageTransition>
  );
}
