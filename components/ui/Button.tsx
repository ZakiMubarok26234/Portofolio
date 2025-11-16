'use client';

import Link from 'next/link';
import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: 'primary' | 'secondary';
  icon?: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function Button({ 
  children, 
  href, 
  variant = 'primary', 
  icon, 
  className = '',
  onClick 
}: ButtonProps) {
  const baseStyle = "inline-flex items-center justify-center gap-2 px-6 py-3 font-semibold rounded-xl shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 hover:-translate-y-1";
  
  const styles = {
    primary: "bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-2xl focus:ring-purple-600 hover:from-blue-600 hover:to-purple-700",
    secondary: "bg-white text-gray-900 border-2 border-gray-200 hover:border-purple-300 hover:shadow-xl focus:ring-purple-300",
  };
  
  const appliedStyle = `${baseStyle} ${styles[variant]} ${className}`;

  if (href) {
    if (href.startsWith('mailto:')) {
      return (
        <a href={href} className={appliedStyle}>
          {icon && <span className="flex-shrink-0">{icon}</span>}
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={appliedStyle}>
        {icon && <span className="flex-shrink-0">{icon}</span>}
        {children}
      </Link>
    );
  }
  
  return (
    <button className={appliedStyle} onClick={onClick}>
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </button>
  );
}
