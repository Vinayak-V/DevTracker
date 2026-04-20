import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://devtrackr.local';
  return ['/', '/dashboard', '/skills'].map((path) => ({ url: `${baseUrl}${path}`, lastModified: new Date() }));
}
