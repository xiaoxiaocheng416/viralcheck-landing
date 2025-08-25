'use client';

import { Accordion } from '@/components/ui/accordion';
import { FAQItemComponent } from './faq-item';
import type { FAQItem } from './types';

interface FAQListProps {
  items: FAQItem[];
}

export function FAQList({ items }: FAQListProps) {
  return (
    <Accordion type="single" collapsible className="w-full space-y-2">
      {items.map((item) => (
        <FAQItemComponent key={item.id} item={item} />
      ))}
    </Accordion>
  );
}