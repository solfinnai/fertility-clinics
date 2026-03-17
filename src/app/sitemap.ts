import { MetadataRoute } from 'next';
import { clinics } from '@/data/clinics';
import { getStatesWithCounts } from '@/data/states';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://fertilityfinder.vercel.app';
  
  // Static pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/clinics`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },
  ];

  // Clinic pages
  const clinicPages = clinics.map((clinic) => ({
    url: `${baseUrl}/clinics/${clinic.id}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  // State pages
  const states = getStatesWithCounts();
  const statePages = states.map((state) => ({
    url: `${baseUrl}/states/${state.abbr}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...clinicPages, ...statePages];
}