import React, { ReactNode, ButtonHTMLAttributes } from 'react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
}

export const Button = ({ variant = 'primary', size = 'md', className, children, ...props }: ButtonProps) => {
  const baseStyles = 'inline-flex items-center justify-center font-bold transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-gradient-to-b from-primary to-primary-dim text-on-primary rounded-full shadow-[0_10px_30px_-10px_rgba(69,40,0,0.15)]',
    secondary: 'bg-surface-container-highest text-primary rounded-full',
    outline: 'border border-outline-variant/30 text-on-surface rounded-full hover:bg-surface-container',
    ghost: 'text-on-surface hover:bg-surface-container rounded-full'
  };

  const sizes = {
    sm: 'text-sm py-2 px-4',
    md: 'text-base py-3 px-6 h-12',
    lg: 'text-lg py-4 px-8 w-full h-14'
  };

  return (
    <button className={twMerge(clsx(baseStyles, variants[variant], sizes[size], className))} {...props}>
      {children}
    </button>
  );
};
