import { JSX } from 'react';

import { Section } from '@/components/ui/Section';
import { getServerAllUserReports } from '@/lib/server/getReports';
import { ReportListSwitch } from './ReportListSwitch';

interface Props {
  searchParams: { page?: string; limit?: string };
}

export const ReportPage = async ({
  searchParams,
}: Props): Promise<JSX.Element> => {
  const PAGE_SIZE = 6;

  const page = Math.max(1, Number(searchParams.page) || 1);
  const res = await getServerAllUserReports({ page, limit: PAGE_SIZE });

  const reports = res?.data.reports ?? [];
  const pagination = res?.pagination ?? null;

  return (
    <Section
      withContainer={false}
      className="w-full p-4 min-h-[627px] md:min-h-[756px] mb-[63px] md:mb-8 lg:mb-0 rounded-lg bg-admin-background lg:p-6 pb-[42px] dark:shadow-none lg:shadow-admin"
    >
      <ReportListSwitch reports={reports} page={page} pagination={pagination} />
    </Section>
  );
};
