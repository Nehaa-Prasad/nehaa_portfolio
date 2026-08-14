import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projectsData } from '@/data/projects';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { GithubIcon } from '@/components/icons/SocialIcons';
import { ArrowLeft, ExternalLink, Users, Layers, CheckCircle2, AlertTriangle, Lightbulb, Workflow } from 'lucide-react';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const resolvedParams = await params;
  const project = projectsData.find((p) => p.slug === resolvedParams.slug);
  if (!project) return { title: 'Project Not Found | Nehaa S Prasad' };

  return {
    title: `${project.title} | Nehaa S Prasad`,
    description: project.shortDescription,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const resolvedParams = await params;
  const project = projectsData.find((p) => p.slug === resolvedParams.slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col selection:bg-cyan-500 selection:text-white">
      <Navbar />

      <main className="flex-1 py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          {/* Back link */}
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-mono text-neutral-600 dark:text-neutral-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to all projects</span>
          </Link>

          {/* Header */}
          <div className="space-y-3 border-b border-neutral-200 dark:border-neutral-800 pb-6">
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30">
                {project.category}
              </span>

              {project.isTeamProject && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-mono bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/30">
                  <Users className="w-3.5 h-3.5" />
                  <span>Team Project</span>
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-neutral-50">
              {project.title}
            </h1>

            <p className="text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {project.overview}
            </p>

            {/* Links */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 hover:bg-neutral-800 dark:hover:bg-white text-xs font-medium transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>View GitHub Repository</span>
                </a>
              ) : (
                <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
                  GitHub repository link available upon request.
                </span>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-neutral-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 hover:border-cyan-500 hover:text-cyan-600 dark:hover:text-cyan-400 text-xs font-medium transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>

          {/* Team Notice if applicable */}
          {project.isTeamProject && (
            <div className="p-4 rounded-xl bg-amber-500/5 dark:bg-amber-500/10 border border-amber-500/30 font-mono text-xs text-amber-800 dark:text-amber-300">
              <span className="font-bold flex items-center gap-1.5 mb-1">
                <Users className="w-4 h-4 text-amber-500" />
                Team Project & Contribution:
              </span>
              <p className="text-neutral-700 dark:text-neutral-300">
                {project.myContribution || 'Contribution details to be added.'}
              </p>
            </div>
          )}

          {/* Problem & Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800">
              <h3 className="text-xs font-mono uppercase tracking-wider font-semibold text-neutral-500 dark:text-neutral-400 mb-2 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-500" /> Problem Statement
              </h3>
              <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                {project.problem}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800">
              <h3 className="text-xs font-mono uppercase tracking-wider font-semibold text-neutral-500 dark:text-neutral-400 mb-2 flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4 text-cyan-500" /> Engineering Solution
              </h3>
              <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="p-6 rounded-xl bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800">
            <h3 className="text-xs font-mono uppercase tracking-wider font-semibold text-neutral-500 dark:text-neutral-400 mb-3 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-cyan-500" /> Technical Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-md text-xs font-mono bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700/60"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Key Features */}
          <div className="p-6 rounded-xl bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-wider font-semibold text-neutral-500 dark:text-neutral-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-cyan-500" /> Key Implementation Features
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-neutral-700 dark:text-neutral-300">
              {project.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-500 mt-1.5 shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Architecture Flow */}
          {project.architectureFlow && project.architectureFlow.length > 0 && (
            <div className="p-6 rounded-xl bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-wider font-semibold text-neutral-500 dark:text-neutral-400 flex items-center gap-1.5">
                <Workflow className="w-4 h-4 text-cyan-500" /> System Pipeline / Data Flow
              </h3>
              <div className="p-5 rounded-xl bg-neutral-900 dark:bg-neutral-950 text-neutral-200 border border-neutral-800 font-mono text-xs space-y-2.5">
                {project.architectureFlow.map((step, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <span className="text-cyan-400 font-bold">{idx + 1}.</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Learnings & Challenges */}
          <div className="p-6 rounded-xl bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 space-y-6">
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider font-semibold text-neutral-500 dark:text-neutral-400 mb-3">
                Key Technical Takeaways
              </h3>
              <ul className="space-y-2 text-sm text-neutral-700 dark:text-neutral-300">
                {project.whatILearned.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-cyan-500 font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.challenges && project.challenges.length > 0 && (
              <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800">
                <h3 className="text-xs font-mono uppercase tracking-wider font-semibold text-neutral-500 dark:text-neutral-400 mb-3">
                  Technical Challenges & Solutions
                </h3>
                <ul className="space-y-2 text-sm text-neutral-700 dark:text-neutral-300">
                  {project.challenges.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="text-amber-500 font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
