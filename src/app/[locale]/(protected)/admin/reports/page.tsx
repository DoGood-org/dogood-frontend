import { JSX } from 'react';
import { ReportPage } from '@/components/admin/report/ReportPage';

interface PageProps {
  searchParams: Promise<{
    page?: string;
    limit?: string;
  }>;
}

export default async function AdminReportsPage({
  searchParams,
}: PageProps): Promise<JSX.Element> {
  const sp = await searchParams;
  return <ReportPage searchParams={sp} />;
}
