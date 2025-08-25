'use client';

import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { DynamicIcon } from 'lucide-react/dynamic';
import type { FAQItem } from './types';

export function FAQItemComponent({ item }: { item: FAQItem }) {
  return (
    <AccordionItem
      value={item.id}
      className="bg-background shadow-xs rounded-lg border px-4 last:border-b hover:shadow-md transition-shadow"
    >
      <AccordionTrigger className="cursor-pointer items-center py-5 hover:no-underline">
        <div className="flex items-center gap-3">
          <div className="flex size-6">
            <DynamicIcon
              name={item.icon}
              className="m-auto size-4 text-[#5A90DB]"
            />
          </div>
          <span className="text-base text-left">{item.question}</span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="pb-5">
        <div className="px-9">
          <p className="text-base text-muted-foreground">{item.answer}</p>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}