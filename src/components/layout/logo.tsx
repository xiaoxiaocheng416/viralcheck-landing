'use client';

import { websiteConfig } from '@/config/website';
import { cn } from '@/lib/utils';
import { useTheme } from 'next-themes';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export function Logo({ className }: { className?: string }) {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Only show theme-dependent UI after hydration to prevent mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <Image
        src="/logo4.png"
        alt="Viralcheck Logo"
        title="Viralcheck Logo"
        width={32}
        height={32}
        className="size-8 object-contain rounded-lg"
      />
      <span className="text-lg font-semibold">Viralcheck</span>
    </div>
  );
}
