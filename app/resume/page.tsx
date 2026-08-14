import React from 'react';
import Link from 'next/link';
import { profileData } from '@/data/profile';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ArrowLeft, Download, FileText, ExternalLink } from 'lucide-react';

export const metadata = {
  title: 'Resume | Nehaa S Prasad',
  description: 'View and download the software developer resume of Nehaa S Prasad.',
};

export default function ResumePage() {
  return (
    <div className="min-h-screen flex flex-col selection:bg-cyan-500 selection:text-white">
      <Navbar />

      <main className="flex-1 py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          
          {/* Top Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <Link
                href="/#home"
                className="inline-flex items-center gap-2 text-xs font-mono text-neutral-600 dark:text-neutral-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors mb-2"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to main portfolio</span>
              </Link>
              <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-neutral-100">
                Software Engineer Resume
              </h1>
              <p className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
                {profileData.name} • {profileData.location}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={profileData.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 hover:border-cyan-500 text-xs font-medium transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open PDF Direct</span>
              </a>

              <a
                href={profileData.resumePath}
                download="Nehaa_S_Prasad_Resume.pdf"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-medium transition-all shadow-sm"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          {/* Document Viewer Frame */}
          <div className="w-full h-[75vh] min-h-[550px] rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 overflow-hidden shadow-lg relative">
            <iframe
              src={profileData.resumePath}
              className="w-full h-full border-none"
              title="Nehaa S Prasad Resume PDF"
            />
          </div>

          {/* Information Note */}
          <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-900/80 border border-neutral-200 dark:border-neutral-800 text-xs font-mono text-neutral-500 dark:text-neutral-400 flex items-center justify-between">
            <span>Resume location: <code className="text-cyan-600 dark:text-cyan-400 font-semibold">/public/resume.pdf</code></span>
            <span>File format: PDF</span>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
