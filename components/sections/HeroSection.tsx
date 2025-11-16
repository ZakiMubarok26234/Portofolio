'use client';

import { Button, SectionWrapper } from '@/components/ui';
import { Download } from '@/components/icons';

export function HeroSection() {
  return (
    <SectionWrapper id="hero" className="text-center pt-32 md:pt-40 pb-20">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-20 right-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      </div>
      
      <div className="animate-fade-in-up">
        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
          Halo, saya <span className="gradient-text">Zaki Mubarok</span>
        </h1>
        <p className="text-lg md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
          Junior Frontend Developer yang passionate dalam membangun <span className="font-semibold text-gray-900">aplikasi web modern</span>, responsif, dan user-friendly dengan teknologi terkini.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
          <Button href="#projects" variant="primary" className="btn-smooth">
            Lihat Proyek Saya
          </Button>
          <Button href="/CV-ZakiMubarokGurki.pdf" variant="secondary" icon={<Download />} className="btn-smooth">
            Unduh CV
          </Button>
        </div>
        
        {/* Scroll indicator */}
        <div className="flex justify-center mt-12">
          <div className="animate-bounce">
            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
