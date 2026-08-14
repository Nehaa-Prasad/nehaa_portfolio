'use client';

import React, { useState } from 'react';
import { skillsData } from '@/data/skills';
import { Cpu, Code, Server, Layout, Database, Sparkles, Wrench } from 'lucide-react';

export function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const getCategoryIcon = (title: string) => {
    switch (title.toLowerCase()) {
      case 'languages':
        return <Code className="w-4 h-4 text-cyan-500" />;
      case 'backend':
        return <Server className="w-4 h-4 text-cyan-500" />;
      case 'frontend':
        return <Layout className="w-4 h-4 text-cyan-500" />;
      case 'databases':
        return <Database className="w-4 h-4 text-cyan-500" />;
      case 'ai / ml':
        return <Sparkles className="w-4 h-4 text-cyan-500" />;
      case 'tools':
        return <Wrench className="w-4 h-4 text-cyan-500" />;
      default:
        return <Cpu className="w-4 h-4 text-cyan-500" />;
    }
  };

  return (
    <section id="skills" className="py-16 md:py-20 border-b border-neutral-200/60 dark:border-neutral-800/60">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex items-center gap-2 mb-8">
          <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 uppercase">
              Technical Skills
            </h2>
            <p className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
              Categorized technologies & development tools
            </p>
          </div>
        </div>

        {/* Categories Grid (6 Categories, No Concepts) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((category) => (
            <div
              key={category.title}
              className="p-5 rounded-xl bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 hover:border-cyan-500/40 transition-all shadow-xs flex flex-col justify-between"
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center gap-2 mb-2">
                  {getCategoryIcon(category.title)}
                  <h3 className="text-sm font-bold tracking-wider text-neutral-900 dark:text-neutral-100 uppercase font-mono">
                    {category.title}
                  </h3>
                </div>

                <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-4 line-clamp-2">
                  {category.description}
                </p>

                {/* Skill Pills with Subtle Hover State */}
                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      onMouseEnter={() => setHoveredSkill(skill)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      className={`px-2.5 py-1 rounded-md text-xs font-mono font-medium border transition-colors cursor-default ${
                        hoveredSkill === skill
                          ? 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/40 scale-105'
                          : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 border-neutral-200 dark:border-neutral-700/60'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
