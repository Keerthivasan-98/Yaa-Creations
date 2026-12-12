import type { MetadataRoute } from 'next';
import { services } from '@/data/services';
import { posts } from '@/data/posts';
import { abs } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['/', '/about', '/services', '/products', '/achievements', '/gallery', '/insights', '/contact', '/faqs', '/careers', '/privacy-policy', '/terms-and-conditions',
    ...services.map((s) => `/services/${s.slug}`)];
  return [
    ...pages.map((p) => ({ url: abs(p), priority: p === '/' ? 1 : p.split('/').length > 2 ? 0.7 : 0.8 })),
    ...posts.map((p) => ({ url: abs(`/insights/${p.slug}`), lastModified: p.updated ?? p.date, priority: 0.6 })),
  ];
}
