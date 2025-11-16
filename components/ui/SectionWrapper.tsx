'use client';

import { ReactNode } from 'react';

interface SectionWrapperProps {
  children: ReactNode;
  id: string;
  className?: string;
}

export function SectionWrapper({ children, id, className = '' }: SectionWrapperProps) {
  return (
    <section id={id} className={`w-full max-w-5xl mx-auto py-20 md:py-28 ${className}`}>
      {children}
    </section>
  );
}
