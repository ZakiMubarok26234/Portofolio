'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Github, Linkedin } from '@/components/icons';
import { navLinks } from '@/lib/data';

interface NavbarProps {
  onLinkClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function Navbar({ onLinkClick }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setIsMenuOpen(false);
    onLinkClick(e);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/70 backdrop-blur-xl border-b border-gray-200/50 shadow-sm z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo/Nama */}
          <Link href="/" className="text-2xl font-bold gradient-text hover:opacity-80 transition-opacity">
            Zaki Mubarok
          </Link>
          
          {/* Navigasi Desktop */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={handleLinkClick}
                className="text-gray-600 hover:text-purple-600 font-medium transition-colors relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-purple-600 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
            <div className="flex items-center space-x-4 ml-4 pl-4 border-l border-gray-200">
              <a 
                href="https://github.com/ZakiMubarok26234" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-600 hover:text-purple-600 transition-all"
                title="GitHub"
              >
                <Github />
              </a>
              <a 
                href="https://id.linkedin.com/in/zaki-mubarok-gurki-3451bb269" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-600 hover:text-purple-600 transition-all"
                title="LinkedIn"
              >
                <Linkedin />
              </a>
            </div>
          </div>
          
          {/* Tombol Menu Mobile */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="text-gray-700 hover:text-purple-600 transition-colors"
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>
      
      {/* Menu Mobile */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-white/95 backdrop-blur-lg shadow-lg border-t border-gray-200 py-4 animate-slide-in-down">
          <div className="flex flex-col space-y-2 px-4">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={handleLinkClick}
                className="block px-4 py-2 rounded-lg text-base font-medium text-gray-700 hover:bg-purple-100 hover:text-purple-600 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="flex items-center space-x-4 pt-4 mt-4 border-t border-gray-200">
              <a 
                href="https://github.com/ZakiMubarok26234" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-600 hover:text-purple-600 transition-all"
                title="GitHub"
              >
                <Github />
              </a>
              <a 
                href="https://id.linkedin.com/in/zaki-mubarok-gurki-3451bb269" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-600 hover:text-purple-600 transition-all"
                title="LinkedIn"
              >
                <Linkedin />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
