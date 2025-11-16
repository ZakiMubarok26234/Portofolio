'use client';

import { Github, Linkedin, Mail } from '@/components/icons';

export function Footer() {
  return (
    <footer className="w-full bg-gradient-to-b from-gray-50 to-gray-100 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8 pb-8 border-b border-gray-200">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold gradient-text mb-2">Zaki Mubarok</h3>
            <p className="text-gray-600">Junior Frontend Developer</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Quick Links</h4>
            <div className="space-y-2">
              <a href="#about" className="text-gray-600 hover:text-purple-600 transition-colors">Tentang</a><br/>
              <a href="#skills" className="text-gray-600 hover:text-purple-600 transition-colors">Keterampilan</a><br/>
              <a href="#projects" className="text-gray-600 hover:text-purple-600 transition-colors">Proyek</a><br/>
              <a href="#contact" className="text-gray-600 hover:text-purple-600 transition-colors">Kontak</a>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Ikuti Saya</h4>
            <div className="flex gap-4">
              <a 
                href="https://github.com/ZakiMubarok26234" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-200 hover:bg-purple-600 hover:text-white flex items-center justify-center transition-all duration-300"
                title="GitHub"
              >
                <Github />
              </a>
              <a 
                href="https://id.linkedin.com/in/zaki-mubarok-gurki-3451bb269" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-200 hover:bg-purple-600 hover:text-white flex items-center justify-center transition-all duration-300"
                title="LinkedIn"
              >
                <Linkedin />
              </a>
              <a 
                href="mailto:mubarokjaki75@gmail.com" 
                className="w-10 h-10 rounded-full bg-gray-200 hover:bg-purple-600 hover:text-white flex items-center justify-center transition-all duration-300"
                title="Email"
              >
                <Mail />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <p className="text-gray-600 text-sm">
            &copy; {new Date().getFullYear()} Zaki Mubarok. Dibuat dengan <span className="text-purple-600">❤️</span> menggunakan Next.js & Tailwind CSS.
          </p>
          <p className="text-gray-600 text-sm mt-4 md:mt-0">
            Designed & Developed by Zaki Mubarok
          </p>
        </div>
      </div>
    </footer>
  );
}
