'use client';

import { SectionWrapper } from '@/components/ui';
import { Code } from '@/components/icons';
import { skillsData } from '@/lib/data';

export function SkillsSection() {
  return (
    <SectionWrapper id="skills" className="py-20">
      <div className="text-center mb-16 animate-fade-in-up">
        <span className="text-sm font-semibold text-purple-600 uppercase tracking-wider">Kompetensi</span>
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
          Keterampilan <span className="gradient-text">Teknis</span>
        </h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Teknologi dan tools yang saya kuasai untuk membangun aplikasi web yang luar biasa
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {skillsData.map((skill, index) => (
          <div 
            key={skill.name}
            className="card-smooth group"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="p-6 bg-white rounded-2xl shadow-lg border border-gray-100 hover:border-purple-200 text-center h-full flex flex-col items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white mb-4 group-hover:shadow-lg transition-shadow">
                <Code width={28} height={28} />
              </div>
              <span className="text-lg font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                {skill.name}
              </span>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
