import React, { ReactNode } from 'react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

interface CardProps {
  children: ReactNode;
  className?: string;
  noPadding?: boolean;
  onClick?: () => void;
}

export const Card = ({ children, className, noPadding = false, onClick }: CardProps) => {
  return (
    <div 
      onClick={onClick}
      className={twMerge(
        clsx(
          "bg-surface-container-lowest rounded-3xl overflow-hidden shadow-sm transition-transform duration-200",
          !noPadding && "p-4",
          onClick && "cursor-pointer active:scale-[0.98]",
          className
        )
      )}
    >
      {children}
    </div>
  );
};
