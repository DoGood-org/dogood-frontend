'use client';

import React, { JSX, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';

import { ReportItemDesk } from './ReportItemDesk';
import { Slider } from '@/components/ui/Slider';
import { Pagination } from '@/components/ui/Pagination';
import { OrgNoFound } from '../organizations/OrgNoFound';
import { ReportListProps } from '@/types/admin/reports';
import { HeaderItem } from '@/types/admin/shared';

export const ReportListDesk = ({
  reports,
  page,
  pagination,
  itemsPerSlide = 6,
}: ReportListProps): JSX.Element => {
  const t = useTranslations('adminReport');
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

  const HEADER_ITEMS: HeaderItem[] = [
    { label: t('id') },
    { label: t('reportedUser') },
    { label: t('reportedBy') },
    { label: t('reason') },
    { label: t('status') },
    { label: t('date') },
  ];

  const showPagination = pagination !== null && pagination.totalPages > 1;

  return (
    <>
      <ul className="lg:w-254.5 overflow-hidden grid grid-cols-6 gap-2 lg:gap-4 mb-6 bg-card px-6 py-3 rounded-sm font-semibold list-none w-full md:grid-cols-[60px_130px_120px_80px_80px_60px] lg:grid-cols-[100px_200px_200px_150px_150px_80px]">
        {HEADER_ITEMS.map((item, index) => (
          <li
            key={index}
            className="flex items-center text-left justify-between"
          >
            <span>{item.label}</span>
            {index < HEADER_ITEMS.length - 1 && (
              <span className="text-muted-foreground/30 ml-1">|</span>
            )}
          </li>
        ))}
      </ul>

      {reports.length === 0 ? (
        <OrgNoFound />
      ) : (
        <Slider
          containerClassName="lg:max-w-[1018px]"
          itemClassName="p-0 w-full"
          listClassName="gap-6 w-full"
          showPagination={false}
          items={reports}
          itemsPerSlide={itemsPerSlide}
          renderItem={(report, idx) => (
            <ReportItemDesk key={`${idx}-${report.id}`} report={report} />
          )}
        />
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
