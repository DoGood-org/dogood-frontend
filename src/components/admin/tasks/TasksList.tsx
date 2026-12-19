'use client';

import { Filter } from '@/components/icons';
import { SearchFilter } from '@/components/supportPage/SearchFilter';
import { ActiveFiltersBar } from '@/components/ui/ActiveFiltersBar';
import { FilterPanel } from '@/components/ui/FilterPanel';
import { Slider } from '@/components/ui/Slider';
import { Pagination } from '@/components/ui/Pagination';
import { useMediaQuery } from '@/hooks';
import { FilterConfig, FilterValues, TasksListProps } from '@/types/admin';
import { getTaskStatusOptions } from '@/utils/getTaskStatusOptions';
import { getCategoryOptions } from '@/utils/getCategoryOptions';
import { useTranslations } from 'next-intl';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useCallback, useState } from 'react';
import { OrgNoFound } from '../organizations/OrgNoFound';
import TaskItemMob from './TaskItemMob';
import { TaskItemDesk } from './TaskItemDesk';

export const TasksList = ({
  tasks,
  page,
  pagination,
  itemsPerSlide = 6,
}: TasksListProps): React.JSX.Element => {
  const t = useTranslations('adminTasks');
  const isMobile = useMediaQuery('(max-width: 767px)');
  const router = useRouter();
  const searchParams = useSearchParams();

  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState<boolean>(false);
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

  // ── display helpers ────────────────────────────────────────────────

  const formatFilterLabel = (
    key: keyof FilterValues,
    value: unknown
  ): string => {
    return String(value).toLowerCase();
  };

  const activeFilters: string[] = [];
  if (searchQuery) activeFilters.push(searchQuery);
  if (urlStatus) activeFilters.push(formatFilterLabel('status', urlStatus));
  if (urlCategory)
    activeFilters.push(formatFilterLabel('category', urlCategory));

  const handleRemoveFilter = (label: string): void => {
    if (label === searchQuery) return updateQuery({ search: undefined });
    if (label === formatFilterLabel('status', urlStatus))
      return updateQuery({ status: undefined });
    if (label === formatFilterLabel('category', urlCategory))
      return updateQuery({ category: undefined });
  };

  const showPagination = pagination !== null && pagination.totalPages > 1;
  console.log(tasks);
  return (
    <>
      <div className="flex flex-col gap-2 md:gap-6 lg:max-w-254.5">
        <div className="flex flex-col gap-2 md:flex-row md:gap-4">
          <div className="flex justify-between">
            {isMobile && (
              <button
                className="w-12 h-12 rounded-md bg-card flex items-center justify-center mr-3"
                onClick={() => setIsFilterPanelOpen(!isFilterPanelOpen)}
              >
                <Filter
                  className={`w-5.25 h-6 ${
                    isFilterPanelOpen ? 'text-btn' : 'textforeground'
                  }`}
                />
              </button>
            )}
            <SearchFilter
              handleFilterChange={handleSearch}
              isLabelVisible={false}
              t={t}
              labelClassName="md:w-[304px] lg:w-[501px]"
            />
          </div>
          <div className="flex w-full">
            {(isFilterPanelOpen || !isMobile) && (
              <FilterPanel
                config={filterConfig}
                onFilterChange={handleFilterChange}
                key={resetKey}
                initialValues={{
                  status: urlStatus,
                  category: urlCategory,
                }}
                className="md:gap-2"
              />
            )}
          </div>
        </div>
        <ActiveFiltersBar
          activeFilters={activeFilters}
          onReset={handleResetFilters}
          onRemoveFilter={handleRemoveFilter}
        />
      </div>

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
