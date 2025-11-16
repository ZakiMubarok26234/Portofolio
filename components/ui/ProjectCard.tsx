'use client';

import { Project } from '@/lib/data';
import { Github, ExternalLink } from '@/components/icons';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="card-smooth group h-full bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:border-purple-300 hover:shadow-2xl">
      {/* Image Container */}
      <div className="relative overflow-hidden bg-gray-200 h-56">
        <img 
          src={project.imageUrl} 
          alt={project.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      <div className="p-6 md:p-8 flex flex-col flex-grow">
        {/* Title */}
        <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 mb-5 flex-grow leading-relaxed">
          {project.description}
        </p>
        
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span 
              key={tag} 
              className="text-xs font-semibold px-3 py-1 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 text-purple-700 hover:from-blue-200 hover:to-purple-200 transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>
        
        {/* Links */}
        <div className="flex gap-6 mt-auto pt-4 border-t border-gray-100">
          <a 
            href={project.githubUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-flex items-center gap-2 text-gray-700 hover:text-purple-600 font-semibold transition-colors group/link"
          >
            <div className="group-hover/link:scale-110 transition-transform">
              <Github />
            </div>
            <span>Kode</span>
          </a>
          {project.liveUrl && (
            <a 
              href={project.liveUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-2 text-gray-700 hover:text-purple-600 font-semibold transition-colors group/link"
            >
              <div className="group-hover/link:scale-110 transition-transform">
                <ExternalLink />
              </div>
              <span>Demo</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
