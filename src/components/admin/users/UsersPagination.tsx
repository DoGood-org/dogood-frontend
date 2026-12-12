'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Pagination } from '@/components/ui/Pagination'; // wherever it lives
import type { IPagination } from '@/types/admin';

export const UsersPagination = ({
  pagination,
}: {
  pagination: IPagination;
}): React.JSX.Element => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const goToPage = (page: number): void => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', String(page));
    router.push(`?${params.toString()}`, { scroll: false });
  };

  const { page, totalPages } = pagination;

  if (totalPages <= 1) return <></>;

  return (
    <Pagination
      currentPage={page - 1}
      totalPages={totalPages}
      onPageChange={(zeroBased) => goToPage(zeroBased + 1)}
    />
  );
};
