'use client';

import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface BottomLinkProps {
  href: string;
  label: string;
}

export const BottomLink = ({ href, label }: BottomLinkProps) => {
  return (
    <Link
      href={href}
      className={cn(
        buttonVariants({ variant: 'link', size: 'sm' }),
        'font-normal w-full text-muted-foreground hover:underline underline-offset-4 hover:text-primary'
      )}
    >
      {label}
    </Link>
  );
};
