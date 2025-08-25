'use client';

import { Button } from '@/components/ui/button';

import { ArrowLeftIcon } from 'lucide-react';

export default function AllPostsButton() {
  return (
    <Button
      size="lg"
      variant="default"
      className="inline-flex items-center gap-2 group"
      asChild
    >
      <LocaleLink href="/blog">
        <ArrowLeftIcon
          className="w-5 h-5 
          transition-transform duration-200 group-hover:-translate-x-1"
        />
        <span>{t('allPosts')}</span>
      </LocaleLink>
    </Button>
  );
}
