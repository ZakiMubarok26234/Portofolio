'use client';

import { Button, SectionWrapper } from '@/components/ui';
import { Mail } from '@/components/icons';

export function ContactSection() {
  return (
    <SectionWrapper id="contact" className="py-20">
      <div className="max-w-2xl mx-auto text-center animate-fade-in-up">
        <span className="text-sm font-semibold text-purple-600 uppercase tracking-wider">Kontak</span>
        
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-6">
          Mari Berkolaborasi dan <span className="gradient-text">Terhubung</span>
        </h2>
        
        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
          Saya selalu terbuka untuk diskusi, kolaborasi menarik, atau sekadar bertukar ide tentang teknologi dan web development. Jangan ragu untuk menghubungi saya melalui email atau media sosial!
        </p>

        {/* Email Button */}
        <Button 
          href="mailto:mubarokjaki75@gmail.com" 
          variant="primary" 
          icon={<Mail />}
          className="btn-smooth mb-6 inline-flex"
        >
          mubarokjaki75@gmail.com
        </Button>

        {/* Additional Info */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-gray-600 text-sm">
            Response time: <span className="font-semibold text-gray-900">24 jam</span> ✓
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
