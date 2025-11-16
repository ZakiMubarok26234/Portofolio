'use client';

import { SectionWrapper, ProjectCard } from '@/components/ui';
import { projectsData } from '@/lib/data';

export function ProjectsSection() {
  return (
    <SectionWrapper id="projects" className="py-20">
      <div className="text-center mb-16 animate-fade-in-up">
        <span className="text-sm font-semibold text-purple-600 uppercase tracking-wider">Portfolio</span>
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
          Proyek <span className="gradient-text">Unggulan</span>
        </h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Koleksi proyek terbaik saya yang menunjukkan keahlian dalam frontend development
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {projectsData.map((project, index) => (
          <div key={project.title} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.2}s` }}>
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
