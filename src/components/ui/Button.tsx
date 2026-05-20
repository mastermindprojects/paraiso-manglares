'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'whatsapp';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  children: React.ReactNode;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  className,
  children,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center font-semibold rounded-full transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background';

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const variants = {
    primary:
      'bg-[#00C0F0] text-[#0D1116] hover:bg-[#00D4FF] focus:ring-[#00C0F0] shadow-lg hover:shadow-xl',
    secondary:
      'bg-[#191B36] text-white hover:bg-[#1F2145] focus:ring-[#191B36] border border-white/10 shadow-lg hover:shadow-xl',
    outline:
      'border-2 border-[#00C0F0] text-[#00C0F0] hover:bg-[#00C0F0] hover:text-[#0D1116] focus:ring-[#00C0F0]',
    whatsapp:
      'bg-[#25D366] text-white hover:bg-[#20BD5A] focus:ring-[#25D366] shadow-lg hover:shadow-xl',
  };

  const classes = cn(base, sizes[size], variants[variant], className);

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
