// app/admin/users/UsersList.tsx
'use client';

import { Filter } from '@/components/icons';
import { SearchFilter } from '@/components/supportPage/SearchFilter';
import { ActiveFiltersBar } from '@/components/ui/ActiveFiltersBar';
import { FilterPanel } from '@/components/ui/FilterPanel';
import { Slider } from '@/components/ui/Slider';
import { useMediaQuery } from '@/hooks';
import { FilterConfig, FilterValues, UsersListProps } from '@/types/admin';
import { getUserRoleOptions } from '@/utils/getUserRoleOptions';
import { getUserStatusOptions } from '@/utils/getUserStatusOptions';
import { useTranslations } from 'next-intl';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useCallback, useState } from 'react';
import { OrgNoFound } from '../organizations/OrgNoFound';
import { UserItemMob } from './UserItemMob';
import { UserItemDesk } from './UserItemDesk';
import { format } from 'date-fns';

export const UsersList = ({
  users,
  itemsPerSlide = 6,
}: UsersListProps): React.JSX.Element => {
  const t = useTranslations('adminUsers');
  const isMobile = useMediaQuery('(max-width: 767px)');
  const router = useRouter();
  const searchParams = useSearchParams();

  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState<boolean>(false);
  const [resetKey, setResetKey] = useState(0);

  // URL is the single source of truth — same values the server used
  const searchQuery = searchParams.get('name') ?? '';
  const urlRole = searchParams.get('role') ?? '';
  const urlStatus = searchParams.get('status') ?? '';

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

  const filterConfig: FilterConfig[] = [
    {
      type: 'select',
      key: 'status',
      placeholderKey: 'status',
      placeholder: t('status'),
      options: getUserStatusOptions(t),
      triggerClassName: 'w-22.5 md:w-22 md:text-xs lg:w-40',
    },
    {
      type: 'select',
      key: 'role',
      placeholderKey: 'role',
      placeholder: t('role'),
      options: getUserRoleOptions(t),
      triggerClassName: 'w-22.5 md:w-22 md:text-xs lg:w-40',
    },
    {
      type: 'date',
      key: 'date',
      mode: 'single',
      className: 'w-22.5 md:w-22 md:text-xs lg:w-40',
    },
  ];

  const handleSearch = (query: string): void => {
    updateQuery({ name: query });
  };

  const handleFilterChange = (newFilters: FilterValues): void => {
    updateQuery({
      role: (newFilters.role as string) || undefined,
      status: (newFilters.status as string) || undefined,
      registeredFrom:
        newFilters.date instanceof Date
          ? newFilters.date.toISOString()
          : undefined,
    });
  };

  const handleResetFilters = (): void => {
    router.push('?', { scroll: false });
    setResetKey((prev) => prev + 1);
  };

  const formatFilterLabel = (key: string, value: unknown): string => {
    if (key === 'registeredFrom' && typeof value === 'string') {
      return format(new Date(value), 'dd MMM');
    }
    return String(value);
  };

  const activeFilters: string[] = [];
  if (searchQuery) activeFilters.push(searchQuery);
  if (urlRole) activeFilters.push(formatFilterLabel('role', urlRole));
  if (urlStatus) activeFilters.push(formatFilterLabel('status', urlStatus));
  const urlFrom = searchParams.get('registeredFrom');
  if (urlFrom) activeFilters.push(formatFilterLabel('registeredFrom', urlFrom));

  const handleRemoveFilter = (label: string): void => {
    if (label === searchQuery) return updateQuery({ name: undefined });
    if (label === urlRole) return updateQuery({ role: undefined });
    if (label === urlStatus) return updateQuery({ status: undefined });
    if (urlFrom && label === formatFilterLabel('registeredFrom', urlFrom)) {
      return updateQuery({
        registeredFrom: undefined,
        registeredTo: undefined,
      });
    }
  };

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
                initialValues={{ role: urlRole, status: urlStatus }}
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
    </>
  );
};
