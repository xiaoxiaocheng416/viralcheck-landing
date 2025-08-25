import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface BentoContainerProps {
  children: ReactNode;
  className?: string;
}

export function BentoContainer({ children, className }: BentoContainerProps) {
  return (
    <div
      className={cn(
        'grid w-full auto-rows-fr gap-4',
        'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
        className
      )}
    >
      {children}
    </div>
  );
}