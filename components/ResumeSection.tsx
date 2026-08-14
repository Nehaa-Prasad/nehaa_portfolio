'use client';

import React from 'react';
import Link from 'next/link';
import { profileData } from '@/data/profile';
import { FileText, Download, Eye, ArrowUpRight } from 'lucide-react';

export function ResumeSection() {
  return (
    <section id="resume-section" className="py-16 md:py-20 border-b border-neutral-200/60 dark:border-neutral-800/60 bg-neutral-50/50 dark:bg-neutral-900/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 text-xs font-mono">
              <FileText className="w-3.5 h-3.5" />
              <span>Official Resume PDF</span>
            </div>

            <h3 className="text-xl md:text-2xl font-bold text-neutral-900 dark:text-neutral-100">
              Want a quick overview of my experience and skills?
            </h3>

            <p className="text-sm text-neutral-600 dark:text-neutral-300 max-w-xl">
              Download or view my formal software engineering resume detailing technical capabilities, internship history, and project implementations.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <Link
              href="/resume"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 hover:border-cyan-500 hover:text-cyan-600 dark:hover:text-cyan-400 text-sm font-medium transition-colors"
            >
              <Eye className="w-4 h-4" />
              <span>View Resume</span>
            </Link>

            <a
              href={profileData.resumePath}
              download="Nehaa_S_Prasad_Resume.pdf"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-medium transition-all shadow-sm"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
