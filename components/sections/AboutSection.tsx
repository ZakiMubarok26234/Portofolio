'use client';

import { SectionWrapper } from '@/components/ui';

export function AboutSection() {
  return (
    <SectionWrapper id="about" className="py-20">
      <div className="flex flex-col md:flex-row items-center gap-16">
        {/* Foto Profil */}
        <div className="flex-shrink-0 animate-fade-in-up">
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            {/* Gradient border effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl p-1 opacity-100">
              <div className="w-full h-full bg-white rounded-3xl overflow-hidden">
                <img 
                  src="/img/WhatsApp Image 2025-11-16 at 16.10.43.jpeg" 
                  alt="Foto Profil Zaki Mubarok"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Text Content */}
        <div className="text-left animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <span className="text-sm font-semibold text-purple-600 uppercase tracking-wider">Tentang Saya</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 mt-2">
            Developer Frontend dengan Passion untuk <span className="gradient-text">Inovasi</span>
          </h2>
          
          <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
            <p>
              Saya adalah seorang <span className="font-semibold text-gray-900">Junior Frontend Developer</span> dengan passion tinggi dalam menciptakan antarmuka pengguna yang bersih, intuitif, dan beperforma tinggi. Saya percaya bahwa desain yang baik harus menggabungkan estetika dengan fungsionalitas.
            </p>
            <p>
              Dengan pengalaman dalam <span className="font-semibold text-gray-900">React, Next.js, dan Tailwind CSS</span>, saya terus belajar dan mengeksplorasi teknologi terbaru. Saya juga memanfaatkan AI untuk meningkatkan produktivitas dan kualitas kode saya.
            </p>
            <p>
              Saat ini saya sedang mendalami ekosistem modern web development dan bersemangat untuk berkontribusi pada proyek-proyek yang menantang dan membawa dampak positif.
            </p>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-10">
            <div className="text-center">
              <p className="text-3xl font-bold gradient-text">2+</p>
              <p className="text-sm text-gray-600 mt-1">Projects</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold gradient-text">8+</p>
              <p className="text-sm text-gray-600 mt-1">Skills</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold gradient-text">1+</p>
              <p className="text-sm text-gray-600 mt-1">Years Exp</p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
