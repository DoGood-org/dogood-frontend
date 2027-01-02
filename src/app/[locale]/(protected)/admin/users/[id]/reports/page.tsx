import { ReportPage } from '@/components/admin/report/ReportPage';
import { getPrivateMetadata } from '@/data/metadata';
import { Metadata } from 'next';
import { JSX } from 'react';

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
  searchParams: Promise<{
    page?: number;
    limit?: number;
  }>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return getPrivateMetadata({
    locale,
    namespace: 'metadata.adminUserReports',
  });
}

export default async function AdminUserReportsPage({
  params,
  searchParams,
}: PageProps): Promise<JSX.Element> {
  const [{ id }, sp] = await Promise.all([params, searchParams]);

  return <ReportPage searchParams={sp} userId={id} />;
}
