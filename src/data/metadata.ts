// data/metadata.ts

import { Tlocale } from '@/types';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

export type LocaleProps = {
  params: Promise<{ locale: Tlocale }>;
};

type PageMetadataOptions = {
  locale: string;
  namespace: string;
  path: string;
  values?: Record<string, string | number>;
  noindex?: boolean;
};

type PrivateMetadataOptions = {
  locale: string;
  namespace: string;
  robots?: Metadata['robots'];
  values?: Record<string, string | number>;
};

const BASE_URL = (process.env.BASE_URL || 'http://localhost:3000').replace(
  /\/+$/,
  ''
);

const images = [
  {
    url: '/metadata/DoGood_open_graph.jpg',
    width: 1200,
    height: 630,
    alt: 'DoGood',
  },
];

const localeMap: Record<string, string> = {
  en: 'en_US',
  de: 'de_DE',
};

export async function getBaseMetadata(locale: string): Promise<Metadata> {
  const t = await getTranslations({
    locale,
    namespace: 'metadata',
  });

  const title = t('home.title');
  const description = t('home.description');

  return {
    title: {
      default: title,
      template: '%s | DoGood Impact Inc. ',
    },
    description,

    metadataBase: new URL(BASE_URL),

    manifest: '/metadata/manifest.webmanifest',

    openGraph: {
      title,
      description,
      siteName: 'DoGood',
      locale: localeMap[locale] || 'en_US',
      type: 'website',
      images,
    },

    twitter: {
      title,
      description,
      card: 'summary_large_image',
      images,
    },

    icons: {
      icon: [
        { url: '/metadata/favicon.ico' },
        {
          url: '/metadata/favicon-16x16.png',
          sizes: '16x16',
          type: 'image/png',
        },
        {
          url: '/metadata/favicon-32x32.png',
          sizes: '32x32',
          type: 'image/png',
        },
        {
          url: '/metadata/android-chrome-192x192.png',
          sizes: '192x192',
          type: 'image/png',
        },
        {
          url: '/metadata/android-chrome-512x512.png',
          sizes: '512x512',
          type: 'image/png',
        },
      ],
      shortcut: '/metadata/favicon.ico',
      apple: '/metadata/apple-touch-icon.png',
    },
  };
}

export async function getPageMetadata({
  locale,
  namespace,
  path,
  values,
  noindex,
}: PageMetadataOptions): Promise<Metadata> {
  const t = await getTranslations({
    locale,
    namespace,
  });

  const title = t('title', values ?? {});
  const description = t('description', values ?? {});

  const url = `${BASE_URL}/${locale}${path}`;

  return {
    title,
    description,

    alternates: {
      canonical: url,
    },

    openGraph: {
      title,
      description,
      url,
      siteName: 'DoGood',
      locale: localeMap[locale] || 'en_US',
      type: 'website',
      images,
    },

    robots: noindex
      ? {
          index: false,
          follow: false,
        }
      : undefined,
  };
}

export async function getPrivateMetadata({
  locale,
  namespace,
  robots,
  values,
}: PrivateMetadataOptions): Promise<Metadata> {
  const t = await getTranslations({
    locale,
    namespace,
  });

  const title = t('title', values ?? {});
  const description = t('description', values ?? {});

  return {
    title,
    description,
    ...(robots && { robots }),
  };
}
