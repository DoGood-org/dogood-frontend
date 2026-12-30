// app/sitemap.ts

import type { MetadataRoute } from 'next';
import { stat } from 'node:fs/promises';
import path from 'node:path';

const BASE_URL = (process.env.BASE_URL || 'http://localhost:3000').replace(
  /\/+$/,
  ''
);

const locales = ['en', 'de'];
const startPath = 'src/app/[locale]';

const pages = [
  { path: '/', file: `${startPath}/page.tsx`, priority: 1 },
  {
    path: '/about',
    file: `${startPath}/about/page.tsx`,
    priority: 0.8,
  },
  {
    path: '/cookies',
    file: `${startPath}/cookies/page.tsx`,
    priority: 0.3,
  },
  {
    path: '/donate',
    file: `${startPath}/donate/page.tsx`,
    priority: 0.8,
  },
  {
    path: '/grants',
    file: `${startPath}/grants/page.tsx`,
    priority: 0.8,
  },
  {
    path: '/privacy',
    file: `${startPath}/privacy/page.tsx`,
    priority: 0.3,
  },
  {
    path: '/support',
    file: `${startPath}/support/page.tsx`,
    priority: 0.8,
  },
];

async function getLastModified(file: string): Promise<Date> {
  const filePath = path.join(process.cwd(), file);
  const fileStats = await stat(filePath);

  return fileStats.mtime;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return Promise.all(
    locales.flatMap((locale) =>
      pages.map(async (page) => ({
        url: `${BASE_URL}/${locale}${page.path}`,
        lastModified: await getLastModified(page.file),
        changeFrequency: 'monthly' as const,
        priority: page.priority,
      }))
    )
  );
}
