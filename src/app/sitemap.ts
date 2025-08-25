import { websiteConfig } from '@/config/website';
import { blogSource, categorySource, source } from '@/lib/source';
import type { MetadataRoute } from 'next';
import { getBaseUrl } from '../lib/urls/urls';

/**
 * static routes for sitemap, you may change the routes for your own
 */
const staticRoutes = [
  '/',
  '/pricing',
  '/about',
  '/contact',
  '/waitlist',
  '/changelog',
  '/privacy',
  '/terms',
  '/cookie',
  '/auth/login',
  '/auth/register',
  ...(websiteConfig.blog.enable ? ['/blog'] : []),
  ...(websiteConfig.docs.enable ? ['/docs'] : []),
];

/**
 * Generate a sitemap for the website
 *
 * https://nextjs.org/docs/app/api-reference/functions/generate-sitemaps
 * https://github.com/javayhu/cnblocks/blob/main/app/sitemap.ts
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const sitemapList: MetadataRoute.Sitemap = []; // final result

  // add static routes
  sitemapList.push(
    ...staticRoutes.map((route) => ({
      url: getBaseUrl() + route,
      lastModified: new Date(),
      priority: 1,
      changeFrequency: 'weekly' as const,
    }))
  );

  // add blog related routes if enabled
  if (websiteConfig.blog.enable) {
    // add categories
    sitemapList.push(
      ...categorySource.getPages().map((category) => ({
        url: getBaseUrl() + `/blog/category/${category.slugs[0]}`,
        lastModified: new Date(),
        priority: 0.8,
        changeFrequency: 'weekly' as const,
      }))
    );

    // add paginated blog list pages
    const posts = blogSource.getPages().filter((post) => post.data.published);
    const totalPages = Math.max(
      1,
      Math.ceil(posts.length / websiteConfig.blog.paginationSize)
    );
    // /blog/page/[page] (from 2)
    for (let page = 2; page <= totalPages; page++) {
      sitemapList.push({
        url: getBaseUrl() + `/blog/page/${page}`,
        lastModified: new Date(),
        priority: 0.8,
        changeFrequency: 'weekly' as const,
      });
    }

    // add paginated category pages
    const categories = categorySource.getPages();
    categories.forEach((category) => {
      // posts in this category
      const postsInCategory = blogSource
        .getPages()
        .filter((post) => post.data.published)
        .filter((post) =>
          post.data.categories.some((cat) => cat === category.slugs[0])
        );
      const totalPages = Math.max(
        1,
        Math.ceil(postsInCategory.length / websiteConfig.blog.paginationSize)
      );
      // /blog/category/[slug] (first page)
      sitemapList.push({
        url: getBaseUrl() + `/blog/category/${category.slugs[0]}`,
        lastModified: new Date(),
        priority: 0.8,
        changeFrequency: 'weekly' as const,
      });
      // /blog/category/[slug]/page/[page] (from 2)
      for (let page = 2; page <= totalPages; page++) {
        sitemapList.push({
          url:
            getBaseUrl() + `/blog/category/${category.slugs[0]}/page/${page}`,
          lastModified: new Date(),
          priority: 0.8,
          changeFrequency: 'weekly' as const,
        });
      }
    });

    // add posts (single post pages)
    sitemapList.push(
      ...blogSource.getPages().map((post) => ({
        url: getBaseUrl() + `/blog/${post.slugs.join('/')}`,
        lastModified: new Date(),
        priority: 0.8,
        changeFrequency: 'weekly' as const,
      }))
    );
  }

  // add docs related routes if enabled
  if (websiteConfig.docs.enable) {
    const docsParams = source.generateParams();
    sitemapList.push(
      ...docsParams.map((param) => ({
        url: getBaseUrl() + `/docs/${param.slug.join('/')}`,
        lastModified: new Date(),
        priority: 0.8,
        changeFrequency: 'weekly' as const,
      }))
    );
  }

  return sitemapList;
}
