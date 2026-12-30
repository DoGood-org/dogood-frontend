import type { Metadata } from 'next';
import { Montserrat } from 'next/font/google';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { notFound } from 'next/navigation';
import React from 'react';
import { routing } from '@/i18n/routing';
import '@/app/globals.css';
import ToastProvider from '@/components/ToastProvider';
import { ThemeInitializer } from '@/components/layout/theme/ThemeInitializer';
import { Header } from '@/components/layout/header/Header';
import { Footer } from '@/components/layout/footer/Footer';
import { ReactQueryProvider } from '@/components/providers/ReactQueryProvider';
import { AuthBootstrap } from '@/components/providers/AuthBootstrap';
import { AuthRequiredModal } from '@/components/ui/modals/AuthRequiredModal/AuthRequiredModal';
import { getBaseMetadata } from '@/data/metadata';

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  return getBaseMetadata(locale);
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>): Promise<React.JSX.Element> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  return (
    <html lang={locale}>
      <body
        className={`${montserrat.variable} antialiased flex flex-col justify-between min-h-[100vh]`}
      >
        <ReactQueryProvider>
          <ThemeInitializer />
          <AuthBootstrap />
          <NextIntlClientProvider locale={locale}>
            <Header />
            <main className="pt-[80px] lg:pt-[72px]">{children}</main>
            <Footer />
            <AuthRequiredModal />
          </NextIntlClientProvider>
          <ToastProvider />
        </ReactQueryProvider>
      </body>
    </html>
  );
}
