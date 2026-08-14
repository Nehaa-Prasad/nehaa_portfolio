'use client';

import React from 'react';
import { profileData } from '@/data/profile';
import { GithubIcon, LinkedinIcon } from './icons/SocialIcons';
import { Mail, Send, Copy, Check } from 'lucide-react';

export function Contact() {
  const [copied, setCopied] = React.useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-16 md:py-20 border-b border-neutral-200/60 dark:border-neutral-800/60">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
            <Mail className="w-5 h-5" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
            Let's Connect
          </h2>
        </div>

        <p className="text-base text-neutral-600 dark:text-neutral-300 leading-relaxed mb-8 max-w-2xl">
          I'm currently interested in Software Developer, Backend Developer, and Full-Stack Developer opportunities. Feel free to reach out via email or connect with me on LinkedIn.
        </p>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          
          {/* Email Card */}
          <div className="p-5 rounded-xl bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 hover:border-cyan-500/40 transition-all shadow-xs flex flex-col justify-between">
            <div>
              <div className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-800 w-fit mb-3 text-cyan-600 dark:text-cyan-400">
                <Mail className="w-5 h-5" />
              </div>
              <h3 className="text-xs uppercase tracking-wider font-mono font-semibold text-neutral-400 dark:text-neutral-500 mb-1">
                Direct Email
              </h3>
              <a
                href={`mailto:${profileData.email}`}
                className="text-sm font-medium text-neutral-900 dark:text-neutral-100 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors break-all"
              >
                {profileData.email}
              </a>
            </div>

            <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
              <a
                href={`mailto:${profileData.email}`}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-600 dark:text-cyan-400 hover:underline"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Email</span>
              </a>

              <button
                onClick={handleCopyEmail}
                className="p-1 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 transition-colors cursor-pointer"
                title="Copy email address"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* LinkedIn Card */}
          <div className="p-5 rounded-xl bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 hover:border-cyan-500/40 transition-all shadow-xs flex flex-col justify-between">
            <div>
              <div className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-800 w-fit mb-3 text-cyan-600 dark:text-cyan-400">
                <LinkedinIcon className="w-5 h-5" />
              </div>
              <h3 className="text-xs uppercase tracking-wider font-mono font-semibold text-neutral-400 dark:text-neutral-500 mb-1">
                LinkedIn Profile
              </h3>
              <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                nehaa-s-prasad-339406243
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800">
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-600 dark:text-cyan-400 hover:underline"
              >
                <span>View LinkedIn</span>
                <Send className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* GitHub Card */}
          <div className="p-5 rounded-xl bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 hover:border-cyan-500/40 transition-all shadow-xs flex flex-col justify-between">
            <div>
              <div className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-800 w-fit mb-3 text-cyan-600 dark:text-cyan-400">
                <GithubIcon className="w-5 h-5" />
              </div>
              <h3 className="text-xs uppercase tracking-wider font-mono font-semibold text-neutral-400 dark:text-neutral-500 mb-1">
                GitHub Profile
              </h3>
              <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                Nehaa-Prasad
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800">
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-600 dark:text-cyan-400 hover:underline"
              >
                <span>View GitHub</span>
                <Send className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
