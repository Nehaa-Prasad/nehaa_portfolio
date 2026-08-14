'use client';

import React from 'react';
import { profileData } from '@/data/profile';
import { User } from 'lucide-react';

export function About() {
  const areas = [
    "Backend Development",
    "Full-Stack Applications",
    "AI/ML Integration",
    "IoT"
  ];

  return (
    <section id="about" className="py-16 md:py-20 border-b border-neutral-200/60 dark:border-neutral-800/60">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex items-center gap-2 mb-8">
          <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
            <User className="w-5 h-5" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
            About Me
          </h2>
        </div>

        {/* Clean, Wide 2-Paragraph Bio */}
        <div className="space-y-4 text-neutral-600 dark:text-neutral-300 leading-relaxed text-base sm:text-lg">
          {profileData.aboutParagraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {/* Subtle Bottom Line: Areas I work across */}
        <div className="mt-8 pt-6 border-t border-neutral-200/60 dark:border-neutral-800/60 flex flex-wrap items-center gap-2 text-xs font-mono">
          <span className="text-neutral-400 dark:text-neutral-500 font-semibold uppercase tracking-wider">
            Areas I work across:
          </span>
          <div className="flex flex-wrap items-center gap-2 text-neutral-700 dark:text-neutral-300">
            {areas.map((area, idx) => (
              <React.Fragment key={area}>
                <span className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
                  {area}
                </span>
                {idx < areas.length - 1 && (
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
