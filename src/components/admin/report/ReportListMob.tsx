'use client';

import React, { JSX, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ReportItemMob } from './ReportItemMob';
import { Pagination } from '@/components/ui/Pagination';
import { OrgNoFound } from '../organizations/OrgNoFound';
import { ReportListProps } from '@/types/admin/reports';

export const ReportListMob = ({
  reports,
  page,
  pagination,
}: ReportListProps): JSX.Element => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const goToPage = useCallback(
    (nextPage: number) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set('page', String(nextPage));
      router.push(`?${params.toString()}`, { scroll: false });
    },
    [router, searchParams]
  );

  const showPagination = pagination !== null && pagination.totalPages > 1;

  return (
    <>
      {reports.length === 0 ? (
        <OrgNoFound />
      ) : (
        <ul>
          {reports.map((report) => (
            <li key={report.id}>
              <ReportItemMob report={report} />
            </li>
          ))}
        </ul>
      )}

      {showPagination && pagination && (
        <Pagination
          currentPage={page - 1}
          totalPages={pagination.totalPages}
          onPageChange={(newPage) => goToPage(newPage + 1)}
        />
      )}
    </>
  );
};
