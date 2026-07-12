import React from 'react';
import { PageTransition } from '@/components/PageTransition';
import { HudCard } from '@/components/ui/HudCard';
import { Code2, Database, Layout, Smartphone, Brain, Box, Wrench, Shield } from 'lucide-react';
import { motion } from 'motion/react';

const skillCategories = [
  {
    title: 'FRONTEND',
    icon: Layout,
    skills: [
      { name: 'React', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'Next.js', level: 65 },
      // { name: 'Framer Motion', level: 80 },
      // { name: 'Zustand', level: 85 }
    ]
  },
  {
    title: 'BACKEND',
    icon: Database,
    skills: [
      { name: 'Python', level: 90 },
      { name: 'REST APIs', level: 85 },
      { name: 'Go', level: 65 },
      { name: 'Node.js', level: 75 },
      { name: 'Express', level: 65 },
      // { name: 'GraphQL', level: 50 }
    ]
  },
  {
    title: 'MOBILE',
    icon: Smartphone,
    skills: [
      { name: 'React Native', level: 90 },
      { name: 'Expo', level: 85 },
      { name: 'Java', level: 70 },
      // { name: 'Swift', level: 60 },
      // { name: 'Kotlin', level: 50 }
    ]
  },
  {
    title: 'AI / ML',
    icon: Brain,
    skills: [
      { name: 'Scikit-learn', level: 80 },
      { name: 'LangChain', level: 80 },
      { name: 'LLM', level: 65 },
      { name: 'Ollama', level: 90 },
      { name: 'Huggingface', level: 95 },
    ]
  },
  {
    title: 'DATABASES',
    icon: Box,
    skills: [
      { name: 'Firebase', level: 85 },
      { name: 'Supabase', level: 70 },
      { name: 'MySQL', level: 85 },
      { name: 'NoSQL', level: 75 },
      // { name: 'PostgreSQL', level: 85 },
      // { name: 'MongoDB', level: 80 },
      // { name: 'Redis', level: 75 },
    ]
  },
  {
    title: 'TOOLS & DEVOPS',
    icon: Wrench,
    skills: [
      { name: 'Git', level: 95 },
      { name: 'GitHub', level: 95 },
      { name: 'System Design', level: 75 },
      { name: 'Vercel', level: 90 },
      { name: 'Linux', level: 85 },
      // { name: 'Docker', level: 80 },
      // { name: 'AWS', level: 70 },
      // { name: 'CI/CD', level: 75 }
    ]
  }
];

export function Skills({ id }: { id?: string }) {
  return (
    <PageTransition id={id} className="min-h-screen flex flex-col justify-center space-y-8 pb-12 pt-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-danger/30 pb-4">
        <div>
          <h1 className="font-display font-bold text-4xl tracking-widest text-white uppercase flex items-center gap-3">
            // LOADOUT & ARSENAL
          </h1>
          <p className="text-text-muted font-mono text-sm mt-2">Technical capabilities and specializations.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category, i) => (
          <HudCard key={i} variant="default" className="group">
            <div className="flex items-center gap-4 mb-6 pb-4 border-b border-white/10">
              <div className="w-10 h-10 bg-surface border border-white/20 flex items-center justify-center group-hover:border-danger group-hover:text-danger transition-colors">
                <category.icon className="w-5 h-5" />
              </div>
              <h2 className="font-display font-bold text-xl tracking-widest text-white group-hover:text-danger transition-colors">
                {category.title}
              </h2>
            </div>
            
            <div className="flex flex-col gap-3">
              {category.skills.map((skill, j) => (
                <div key={j} className="group/skill">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-mono text-xs tracking-wider text-text-muted group-hover/skill:text-white transition-colors">{skill.name}</span>
                    <span className="font-mono text-[10px] text-danger/50 group-hover/skill:text-danger transition-colors">{skill.level}%</span>
                  </div>
                  <div className="h-1 bg-surface border border-white/10 w-full relative overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: 0.1 * j }}
                      viewport={{ once: true }}
                      className="absolute top-0 left-0 h-full bg-danger/50 group-hover/skill:bg-danger transition-colors"
                    />
                  </div>
                </div>
              ))}
            </div>
          </HudCard>
        ))}
      </div>

      <HudCard variant="danger" className="mt-8 flex flex-col md:flex-row items-center gap-6 p-8">
        <Shield className="w-16 h-16 text-danger shrink-0" />
        <div>
          <h3 className="font-display font-bold text-2xl tracking-widest text-white mb-2">SECURITY CLEARANCE</h3>
          <p className="text-sm text-text-muted font-mono leading-relaxed max-w-3xl">
            All deployments undergo rigorous security audits, vulnerability scanning, and performance profiling. Maintaining high standards for code quality, strict typing, and test coverage across all active modules.
          </p>
        </div>
      </HudCard>
    </PageTransition>
  );
}
