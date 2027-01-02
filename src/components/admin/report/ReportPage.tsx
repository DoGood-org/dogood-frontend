import { JSX } from 'react';
import { Section } from '@/components/ui/Section';
import {
  getServerAllUserReports,
  getServerUserReports,
} from '@/lib/server/getReports';
import { ReportListSwitch } from './ReportListSwitch';
import { UserReportsPageProps } from '@/types/admin/reports';

export const ReportPage = async ({
  searchParams,
  userId,
}: UserReportsPageProps & { userId?: string }): Promise<JSX.Element> => {
  const PAGE_SIZE = 6;
  const page = Math.max(1, Number(searchParams.page) || 1);

  const query = { page, limit: PAGE_SIZE };

  const res = userId
    ? await getServerUserReports(userId, query) // 👈
    : await getServerAllUserReports(query);

  const reports = res?.data.reports ?? [];
  const pagination = res?.pagination ?? null;

  return (
    <Section
      withContainer={false}
      className="w-full p-4 min-h-156.75 md:min-h-189 mb-15.75 md:mb-8 lg:mb-0 rounded-lg bg-admin-background lg:p-6 pb-[42px] dark:shadow-none lg:shadow-admin"
    >
      <ReportListSwitch reports={reports} page={page} pagination={pagination} />
    </Section>
  );
};
