'use client';

import React, { useState } from 'react';
import { profileData } from '@/data/profile';
import { GithubIcon, LinkedinIcon } from './icons/SocialIcons';
import { ArrowRight, Download, Terminal } from 'lucide-react';

export function Hero() {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  const techStack = [
    { name: 'Python', role: 'Primary Backend Language' },
    { name: 'FastAPI', role: 'Asynchronous REST APIs' },
    { name: 'Django', role: 'Full-Featured Web Framework' },
    { name: 'Next.js', role: 'Full-Stack React Framework' },
    { name: 'SQL', role: 'Relational Database Queries' },
    { name: 'Supabase', role: 'PostgreSQL Cloud Backend' },
  ];

  const handleViewWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const projectsElement = document.getElementById('projects');
    if (projectsElement) {
      projectsElement.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.hash = 'projects';
    }
  };

  return (
    <section id="home" className="pt-12 pb-16 md:pt-20 md:pb-24 border-b border-neutral-200/60 dark:border-neutral-800/60">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Subtle Availability Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 text-xs font-mono mb-6">
          <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
          <span>Open to Software / Backend / Full-Stack Developer Roles</span>
        </div>

        {/* Main Header */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 mb-3 uppercase">
          {profileData.name}
        </h1>

        {/* Primary Role Subtitle */}
        <div className="text-xl sm:text-2xl font-semibold text-cyan-600 dark:text-cyan-400 mb-4 tracking-tight">
          Software Developer <span className="text-neutral-400 dark:text-neutral-600 font-light mx-1">|</span> Backend <span className="text-neutral-400 dark:text-neutral-600 font-light mx-1">|</span> Full-Stack
        </div>

        {/* Short Description */}
        <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed mb-8 max-w-3xl">
          {profileData.summary}
        </p>

        {/* Primary & Secondary Action Buttons */}
        <div className="flex flex-wrap items-center gap-4 mb-8">
          <a
            href="#projects"
            onClick={handleViewWork}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-medium transition-all shadow-sm hover:shadow-cyan-500/20 cursor-pointer"
          >
            <span>View My Work</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href={profileData.resumePath}
            download="Nehaa_S_Prasad_Resume.pdf"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 hover:border-cyan-500 hover:text-cyan-600 dark:hover:text-cyan-400 text-sm font-medium transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Download Resume</span>
          </a>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-6 pb-8 text-sm font-medium text-neutral-600 dark:text-neutral-400">
          <a
            href={profileData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            <span>GitHub</span>
          </a>

          <a
            href={profileData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
          >
            <LinkedinIcon className="w-4 h-4" />
            <span>LinkedIn</span>
          </a>
        </div>

        {/* Technical Stack Line with Interactive Tooltips */}
        <div className="pt-6 border-t border-neutral-200/60 dark:border-neutral-800/60">
          <div className="flex items-center gap-2 text-xs font-mono text-neutral-400 dark:text-neutral-500 mb-2">
            <Terminal className="w-3.5 h-3.5 text-cyan-500" />
            <span>Core Stack:</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-sm">
            {techStack.map((tech, idx) => (
              <React.Fragment key={tech.name}>
                <div className="relative group/tech">
                  <span
                    onMouseEnter={() => setHoveredTech(tech.name)}
                    onMouseLeave={() => setHoveredTech(null)}
                    className="cursor-pointer text-neutral-800 dark:text-neutral-200 hover:text-cyan-600 dark:hover:text-cyan-400 font-semibold px-1.5 py-0.5 rounded hover:bg-cyan-500/10 transition-colors"
                  >
                    {tech.name}
                  </span>

                  {/* Subtle Tooltip */}
                  {hoveredTech === tech.name && (
                    <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 px-2.5 py-1 rounded bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 text-[11px] font-mono whitespace-nowrap shadow-md pointer-events-none animate-in fade-in zoom-in-95 duration-150 z-20">
                      {tech.role}
                    </div>
                  )}
                </div>

                {idx < techStack.length - 1 && (
                  <span className="text-neutral-400 dark:text-neutral-600">·</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
