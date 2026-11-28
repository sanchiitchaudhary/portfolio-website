import React from 'react';
import ProjectCard from '@/components/ProjectCard';
import { projectsData } from '@/data/projectsData';

export default function Projects() {
  return (
    <section id="projects" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#1f2e24] pb-6 gap-4">
        <div>
          <p className="text-xs font-mono-tech text-emerald-500 uppercase tracking-widest">
            01 / SELECTED WORK
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold font-mono-tech text-emerald-50 tracking-tight mt-2">
            Ideas, engineered<span className="text-[#10b981]">.</span>
          </h2>
        </div>
        <p className="text-sm font-mono-tech text-gray-400">
          Agents. Systems. Applied Intelligence.
        </p>
      </div>

      {/* Projects List */}
      <div className="space-y-8">
        {projectsData.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
