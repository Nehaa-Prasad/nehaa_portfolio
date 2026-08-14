'use client';

import React, { useState } from 'react';
import { projectsData, ProjectItem } from '@/data/projects';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { FolderGit2 } from 'lucide-react';

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);

  const categories = ['All', 'Full Stack', 'Backend', 'AI/ML'];

  const filteredProjects = selectedCategory === 'All'
    ? projectsData
    : projectsData.filter((project) => {
        const target = selectedCategory.toLowerCase().replace(/[\s\/]+/g, '');
        const cat = project.category.toLowerCase().replace(/[\s\/]+/g, '');
        const tags = project.tags.map((t) => t.toLowerCase().replace(/[\s\/]+/g, ''));
        return cat.includes(target) || tags.some((t) => t.includes(target));
      });

  return (
    <section id="projects" className="py-16 md:py-20 border-b border-neutral-200/60 dark:border-neutral-800/60">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title & Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                <FolderGit2 className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 uppercase">
                Featured Projects
              </h2>
            </div>
            <p className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
              Mini case studies of applications, backend services, and deep learning systems
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-cyan-600 text-white shadow-xs'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              onSelect={(p) => setActiveModalProject(p)}
            />
          ))}
        </div>

        {/* Modal View / Mini Case Study Popup */}
        <ProjectModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />

      </div>
    </section>
  );
}
