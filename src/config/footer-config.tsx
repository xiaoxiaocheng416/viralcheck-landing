import { Routes } from '@/routes';
import type { NestedMenuItem } from '@/types';
import { websiteConfig } from './website';

/**
 * Get footer config with hardcoded English strings
 *
 * @returns The footer config with English titles
 */
export function getFooterLinks(): NestedMenuItem[] {
  return [
    {
      title: 'Product',
      items: [
        {
          title: 'Features',
          href: Routes.Features,
          external: false,
        },
        {
          title: 'Pricing',
          href: Routes.Pricing,
          external: false,
        },
        {
          title: 'FAQ',
          href: Routes.FAQ,
          external: false,
        },
      ],
    },
    {
      title: 'Resources',
      items: [
        ...(websiteConfig.blog.enable
          ? [
              {
                title: 'Blog',
                href: Routes.Blog,
                external: false,
              },
            ]
          : []),
        ...(websiteConfig.docs.enable
          ? [
              {
                title: 'Documentation',
                href: Routes.Docs,
                external: false,
              },
            ]
          : []),
        {
          title: 'Changelog',
          href: Routes.Changelog,
          external: false,
        },
        {
          title: 'Roadmap',
          href: Routes.Roadmap,
          external: true,
        },
      ],
    },
    {
      title: 'Company',
      items: [
        {
          title: 'About',
          href: Routes.About,
          external: false,
        },
        {
          title: 'Contact',
          href: Routes.Contact,
          external: false,
        },
        {
          title: 'Waitlist',
          href: Routes.Waitlist,
          external: false,
        },
      ],
    },
    {
      title: 'Legal',
      items: [
        {
          title: 'Cookie Policy',
          href: Routes.CookiePolicy,
          external: false,
        },
        {
          title: 'Privacy Policy',
          href: Routes.PrivacyPolicy,
          external: false,
        },
        {
          title: 'Terms of Service',
          href: Routes.TermsOfService,
          external: false,
        },
      ],
    },
  ];
}
