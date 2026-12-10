import type { MetadataRoute } from 'next';
import { blogPosts } from '@/data/blogPosts';
import { ALL_IJMB_LOCATION_SLUGS, ALL_STATE_SLUGS } from '@/data/nigeriaLocations';

const BASE_URL = 'https://www.ijmb.info';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date('2026-12-10'),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: new Date('2026-04-30'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/ijmb-registration`,
      lastModified: new Date('2026-12-10'),
      changeFrequency: 'monthly',
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/ijmb-admission-requirements`,
      lastModified: new Date('2026-04-01'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/ijmb-fees`,
      lastModified: new Date('2026-04-01'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/ijmb-centres-in-nigeria`,
      lastModified: new Date('2026-12-10'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/jupeb-registration`,
      lastModified: new Date('2026-12-10'),
      changeFrequency: 'monthly',
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/jupeb-admission-requirements`,
      lastModified: new Date('2026-12-10'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/jupeb-fees`,
      lastModified: new Date('2026-12-10'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/jupeb-centres-in-nigeria`,
      lastModified: new Date('2026-12-10'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/universities-accepting-ijmb`,
      lastModified: new Date('2026-04-01'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/universities-accepting-jupeb`,
      lastModified: new Date('2026-12-10'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/ijmb-vs-jupeb`,
      lastModified: new Date('2026-12-10'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/ijmb-vs-jamb`,
      lastModified: new Date('2026-03-01'),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/faq`,
      lastModified: new Date('2026-03-01'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: new Date('2026-12-10'),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    { url: `${BASE_URL}/ijmb-centre-oko-anambra`, lastModified: new Date('2026-07-22'), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/ijmb-centre-ilorin-kwara`, lastModified: new Date('2026-07-22'), changeFrequency: 'monthly', priority: 0.9 },
    {
      url: `${BASE_URL}/contact`,
      lastModified: new Date('2026-04-29'),
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/register`,
      lastModified: new Date('2026-12-10'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/login`,
      lastModified: new Date('2026-04-01'),
      changeFrequency: 'yearly',
      priority: 0.7,
    },
  ];

  // Canonical user-facing URLs (/ijmb-in-{slug}) for all 37 states + 28 legacy city hubs
  const ijmbLocationPages: MetadataRoute.Sitemap = ALL_IJMB_LOCATION_SLUGS.map((slug) => ({
    url: `${BASE_URL}/ijmb-in-${slug}`,
    lastModified: new Date('2026-12-10'),
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  // Canonical user-facing URLs (/jupeb-in-{state}) for all 36 Nigerian states + FCT Abuja
  const jupebStatePages: MetadataRoute.Sitemap = ALL_STATE_SLUGS.map((state) => ({
    url: `${BASE_URL}/jupeb-in-${state}`,
    lastModified: new Date('2026-12-10'),
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  const blogPages: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticPages, ...ijmbLocationPages, ...jupebStatePages, ...blogPages];
}
