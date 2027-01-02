'use client';

import { JSX, useCallback, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter, useSearchParams } from 'next/navigation';

import { useMediaQuery } from '@/hooks';
import { Slider } from '@/components/ui/Slider';
import { Pagination } from '@/components/ui/Pagination';
import { OrgNoFound } from '../organizations/OrgNoFound';
import TaskItemMob from './TaskItemMob';
import { TaskItemDesk } from './TaskItemDesk';

import { getTaskStatusOptions } from '@/utils/getTaskStatusOptions';
import { getCategoryOptions } from '@/utils/getCategoryOptions';
import { activeFilterLabels } from '@/utils/filterDisplay';

import { TasksListProps } from '@/types/admin/tasks';
import { FilterConfig, FilterValues } from '@/types/admin/filters';
import { FilterBar } from '@/components/ui/FilterBar';

export const TasksList = ({
  tasks,
  page,
  pagination,
  itemsPerSlide = 6,
}: TasksListProps): JSX.Element => {
  const t = useTranslations('adminTasks');
  const isMobile = useMediaQuery('(max-width: 767px)');
  const router = useRouter();
  const searchParams = useSearchParams();
  const [resetKey, setResetKey] = useState(0);

  const searchQuery = searchParams.get('search') ?? '';
  const urlStatus = searchParams.get('status') ?? '';
  const urlCategory = searchParams.get('category') ?? '';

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
      options: getTaskStatusOptions(t),
      triggerClassName: 'w-[156px] md:w-[140px] lg:w-[240px]',
    },
    {
      type: 'select',
      key: 'category',
      placeholderKey: 'category',
      placeholder: t('category'),
      options: getCategoryOptions(t),
      triggerClassName: 'w-[156px] md:w-[140px] lg:w-[240px]',
    },
  ];

  const handleSearch = (query: string): void => {
    updateQuery({ search: query });
  };

  const handleFilterChange = (newFilters: FilterValues): void => {
    updateQuery({
      status: (newFilters.status as string) || undefined,
      category: (newFilters.category as string) || undefined,
    });
  };

  const handleResetFilters = (): void => {
    router.push('?', { scroll: false });
    setResetKey((prev) => prev + 1);
  };

  // ── active filters ──────────────────────────────────────────────────

  const activeFilters: string[] = activeFilterLabels({
    ...(searchQuery ? { search: searchQuery } : {}),
    ...(urlStatus ? { status: urlStatus } : {}),
    ...(urlCategory ? { category: urlCategory } : {}),
  });

  const handleRemoveFilter = (label: string): void => {
    if (label === searchQuery.toLowerCase()) {
      return updateQuery({ search: undefined });
    }
    if (label === urlStatus.toLowerCase()) {
      return updateQuery({ status: undefined });
    }
    if (label === urlCategory.toLowerCase()) {
      return updateQuery({ category: undefined });
    }
  };

  const showPagination = pagination !== null && pagination.totalPages > 1;

  return (
    <>
      <FilterBar
        t={t}
        filterConfig={filterConfig}
        initialValues={{
          status: urlStatus,
          category: urlCategory,
        }}
        onSearch={handleSearch}
        onFilterChange={handleFilterChange}
        activeFilters={activeFilters}
        onRemoveFilter={handleRemoveFilter}
        onReset={handleResetFilters}
        resetKey={resetKey}
      />

      {tasks.length === 0 ? (
        <OrgNoFound />
      ) : isMobile ? (
        <ul className="flex flex-col gap-2">
          {tasks.map((task) => (
            <li key={task.id}>
              <TaskItemMob task={task} searchQuery={searchQuery} />
            </li>
          ))}
        </ul>
      ) : (
        <Slider
          containerClassName="lg:max-w-[1018px]"
          itemClassName="p-0 w-full"
          listClassName="gap-6 w-full"
          showPagination={false}
          items={tasks}
          itemsPerSlide={itemsPerSlide}
          renderItem={(task) => (
            <TaskItemDesk key={task.id} task={task} searchQuery={searchQuery} />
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
