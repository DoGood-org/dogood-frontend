'use client';

import { JSX, useCallback, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter, useSearchParams } from 'next/navigation';
import { endOfDay, parseISO, startOfDay } from 'date-fns';
import type { DateRange } from 'react-day-picker';

import { useMediaQuery } from '@/hooks';
import { Slider } from '@/components/ui/Slider';
import { Pagination } from '@/components/ui/Pagination';
import { OrgNoFound } from '../organizations/OrgNoFound';
import { UserItemMob } from './UserItemMob';
import { UserItemDesk } from './UserItemDesk';

import { getUserRoleOptions } from '@/utils/getUserRoleOptions';
import { getUserStatusOptions } from '@/utils/getUserStatusOptions';
import { activeFilterLabels, formatRangeLabel } from '@/utils/filterDisplay';

import { UsersListProps } from '@/types/admin/users';
import { FilterConfig, FilterValues } from '@/types/admin/filters';
import { FilterBar } from '@/components/ui/FilterBar';

export const UsersList = ({
  users,
  page,
  pagination,
  itemsPerSlide = 6,
}: UsersListProps): JSX.Element => {
  const t = useTranslations('adminUsers');
  const isMobile = useMediaQuery('(max-width: 767px)');
  const router = useRouter();
  const searchParams = useSearchParams();
  const [resetKey, setResetKey] = useState(0);

  const searchQuery = searchParams.get('name') ?? '';
  const urlRole = searchParams.get('role') ?? '';
  const urlStatus = searchParams.get('status') ?? '';
  const urlFrom = searchParams.get('registeredFrom');
  const urlTo = searchParams.get('registeredTo');

  const updateQuery = useCallback(
    (patch: Record<string, string | undefined>) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(patch).forEach(([k, v]) => {
        if (v === undefined || v === '') params.delete(k);
        else params.set(k, v);
      });
      params.set('page', '1');
      router.push(`?${params.toString()}`, { scroll: false });
    },
    [router, searchParams]
  );

  const goToPage = useCallback(
    (nextPage: number) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set('page', String(nextPage));
      router.push(`?${params.toString()}`, { scroll: false });
    },
    [router, searchParams]
  );

  const filterConfig: FilterConfig[] = [
    {
      type: 'select',
      key: 'status',
      placeholderKey: 'status',
      placeholder: t('status'),
      options: getUserStatusOptions(t),
      triggerClassName: 'md:text-xs w-25 md:w-22 lg:w-40',
    },
    {
      type: 'select',
      key: 'role',
      placeholderKey: 'role',
      placeholder: t('role'),
      options: getUserRoleOptions(t),
      triggerClassName: 'md:text-xs w-25 md:w-22 lg:w-40',
    },
    {
      type: 'date',
      key: 'dateRange',
      mode: 'range',
      className: 'w-25 md:w-22 lg:w-40',
    },
  ];

  const handleSearch = (query: string): void => {
    updateQuery({ name: query });
  };

  const handleFilterChange = (newFilters: FilterValues): void => {
    const range = newFilters.dateRange as DateRange | undefined;

    updateQuery({
      role: (newFilters.role as string) || undefined,
      status: (newFilters.status as string) || undefined,
      registeredFrom: range?.from
        ? startOfDay(range.from).toISOString()
        : undefined,
      registeredTo: range?.to ? endOfDay(range.to).toISOString() : undefined,
    });
  };

  const handleResetFilters = (): void => {
    router.push('?', { scroll: false });
    setResetKey((prev) => prev + 1);
  };

  // ── active filters ──────────────────────────────────────────────────

  const activeFilters: string[] = activeFilterLabels({
    ...(searchQuery ? { name: searchQuery } : {}),
    ...(urlRole ? { role: urlRole } : {}),
    ...(urlStatus ? { status: urlStatus } : {}),
  });

  const rangeLabel = urlFrom || urlTo ? formatRangeLabel(urlFrom, urlTo) : '';
  if (rangeLabel) activeFilters.push(rangeLabel);

  const handleRemoveFilter = (label: string): void => {
    if (label === searchQuery.toLowerCase()) {
      return updateQuery({ name: undefined });
    }
    if (label === urlRole.toLowerCase()) {
      return updateQuery({ role: undefined });
    }
    if (label === urlStatus.toLowerCase()) {
      return updateQuery({ status: undefined });
    }
    if (rangeLabel && label === rangeLabel) {
      return updateQuery({
        registeredFrom: undefined,
        registeredTo: undefined,
      });
    }
  };

  // ── initial values for FilterPanel ──────────────────────────────────

  const initialDateRange: DateRange | undefined =
    urlFrom || urlTo
      ? {
          from: urlFrom ? parseISO(urlFrom) : undefined,
          to: urlTo ? parseISO(urlTo) : undefined,
        }
      : undefined;

  const showPagination = pagination !== null && pagination.totalPages > 1;

  return (
    <>
      <FilterBar
        t={t}
        filterConfig={filterConfig}
        initialValues={{
          role: urlRole,
          status: urlStatus,
          dateRange: initialDateRange,
        }}
        onSearch={handleSearch}
        onFilterChange={handleFilterChange}
        activeFilters={activeFilters}
        onRemoveFilter={handleRemoveFilter}
        onReset={handleResetFilters}
        resetKey={resetKey}
      />

      {users.length === 0 ? (
        <OrgNoFound />
      ) : isMobile ? (
        <ul className="flex flex-col gap-2">
          {users.map((user) => (
            <li key={user.id}>
              <UserItemMob user={user} searchQuery={searchQuery} />
            </li>
          ))}
        </ul>
      ) : (
        <Slider
          containerClassName="lg:max-w-[1018px]"
          itemClassName="p-0 w-full"
          listClassName="gap-6 w-full"
          showPagination={false}
          items={users}
          itemsPerSlide={itemsPerSlide}
          renderItem={(user) => (
            <UserItemDesk key={user.id} user={user} searchQuery={searchQuery} />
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
