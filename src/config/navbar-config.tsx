import { Routes } from '@/routes';
import type { NestedMenuItem } from '@/types';
import {
  CircleHelpIcon,
  FileTextIcon,
  MailIcon,
  NewspaperIcon,
} from 'lucide-react';
import { websiteConfig } from './website';

/**
 * Get navbar config
 *
 * @returns The navbar config with static English titles and descriptions
 */
export function getNavbarLinks(): NestedMenuItem[] {
  return [
    {
      title: 'How it Works',
      href: Routes.Features,
      external: false,
    },
    {
      title: 'Pricing',
      href: Routes.Pricing,
      external: false,
    },
    {
      title: 'Resources',
      items: [
        ...(websiteConfig.blog.enable
          ? [
              {
                title: 'Blog',
                description: 'Read our latest insights and updates',
                icon: <NewspaperIcon className="size-4 shrink-0" />,
                href: Routes.Blog,
                external: false,
              },
            ]
          : []),
        ...(websiteConfig.docs.enable
          ? [
              {
                title: 'Documentation',
                description: 'Learn how to use Viralcheck',
                icon: <FileTextIcon className="size-4 shrink-0" />,
                href: Routes.Docs,
                external: false,
              },
            ]
          : []),
        {
          title: 'Contact',
          description: 'Get in touch with our team',
          icon: <MailIcon className="size-4 shrink-0" />,
          href: Routes.Contact,
          external: false,
        },
        {
          title: 'FAQ',
          description: 'Frequently asked questions',
          icon: <CircleHelpIcon className="size-4 shrink-0" />,
          href: Routes.FAQ,
          external: false,
        },
      ],
    },
  ];
}
