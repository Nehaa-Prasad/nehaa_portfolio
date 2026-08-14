'use client';

import React from 'react';
import { experienceData } from '@/data/experience';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

export function Experience() {
  return (
    <section id="experience" className="py-16 md:py-20 border-b border-neutral-200/60 dark:border-neutral-800/60">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex items-center gap-2 mb-10">
          <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
            <Briefcase className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 uppercase">
              Work Experience
            </h2>
            <p className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
              Software engineering internships & technical experience
            </p>
          </div>
        </div>

        {/* Developer Timeline Layout */}
        <div className="relative pl-6 md:pl-8 border-l-2 border-neutral-200 dark:border-neutral-800 space-y-10">
          {experienceData.map((item) => (
            <div key={item.id} className="relative group">
              
              {/* Timeline Indicator Dot */}
              {item.isCurrent ? (
                /* Pulsing Blue Dot for Current Internship */
                <div className="absolute -left-[31px] md:-left-[39px] top-1.5 flex items-center justify-center">
                  <span className="absolute w-5 h-5 rounded-full bg-cyan-500/40 animate-ping" />
                  <span className="w-3.5 h-3.5 rounded-full bg-cyan-500 border-2 border-white dark:border-neutral-900 relative z-10" />
                </div>
              ) : (
                /* Normal Static Dot for Past Internship */
                <div className="absolute -left-[31px] md:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full bg-neutral-300 dark:bg-neutral-700 border-2 border-white dark:border-neutral-900" />
              )}

              <div className="space-y-3">
                {/* Header Line */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                        {item.role}
                      </h3>
                      {item.isCurrent && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/30">
                          Current Role
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-semibold text-cyan-600 dark:text-cyan-400">
                      {item.company}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-neutral-500 dark:text-neutral-400">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {item.location}
                    </span>
                  </div>
                </div>

                {/* Responsibilities */}
                <ul className="space-y-2 text-sm text-neutral-600 dark:text-neutral-300">
                  {item.responsibilities.map((resp, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 shrink-0" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700/60"
                    >
                      {tech}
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
