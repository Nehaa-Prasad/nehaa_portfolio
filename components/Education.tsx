'use client';

import React from 'react';
import { educationData } from '@/data/education';
import { GraduationCap, Award, MapPin, Calendar, CheckCircle2 } from 'lucide-react';

export function Education() {
  return (
    <section id="education" className="py-16 md:py-20 border-b border-neutral-200/60 dark:border-neutral-800/60">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex items-center gap-2 mb-8">
          <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
              Education
            </h2>
            <p className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
              Academic credentials & degree highlights
            </p>
          </div>
        </div>

        {/* Education Card */}
        <div className="p-6 md:p-8 rounded-xl bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 hover:border-cyan-500/40 transition-all shadow-xs">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30">
                Bachelor of Engineering (B.E.)
              </span>
              <h3 className="text-xl md:text-2xl font-bold text-neutral-900 dark:text-neutral-100 mt-2">
                {educationData.degree}
              </h3>
              <p className="text-base font-medium text-cyan-600 dark:text-cyan-400">
                {educationData.institution}
              </p>
            </div>

            {/* CGPA Badge */}
            <div className="flex flex-col items-start md:items-end">
              <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 font-mono font-bold text-lg">
                <Award className="w-5 h-5 text-emerald-500" />
                <span>CGPA: {educationData.score}</span>
              </div>
              <span className="text-xs font-mono text-neutral-400 dark:text-neutral-500 mt-1">
                Cumulative Grade Point Average
              </span>
            </div>
          </div>

          {/* Location & Period Meta */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-neutral-500 dark:text-neutral-400 mb-6 pb-6 border-b border-neutral-100 dark:border-neutral-800">
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-cyan-500" />
              {educationData.period}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-cyan-500" />
              {educationData.location}
            </span>
          </div>

          {/* Highlights */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-mono uppercase tracking-wider font-semibold text-neutral-500 dark:text-neutral-400">
              Academic Focus & Distinction
            </h4>
            <ul className="space-y-2 text-sm text-neutral-600 dark:text-neutral-300">
              {educationData.highlights.map((highlight, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 shrink-0" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
}
