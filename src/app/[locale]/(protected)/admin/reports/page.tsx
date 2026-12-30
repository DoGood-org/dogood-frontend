import { JSX } from 'react';
import { ReportPage } from '@/components/admin/report/ReportPage';
import { getPrivateMetadata, LocaleProps } from '@/data/metadata';
import { Metadata } from 'next';
import { JSX } from 'react';

export async function generateMetadata({
  params,
}: LocaleProps): Promise<Metadata> {
  const { locale } = await params;

  return getPrivateMetadata({
    locale,
    namespace: 'metadata.adminReports',
  });
}

export default async function AdminReportsPage({
  searchParams,
}: PageProps): Promise<JSX.Element> {
  const sp = await searchParams;
  return <ReportPage searchParams={sp} />;
}
