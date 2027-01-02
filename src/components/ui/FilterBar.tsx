'use client';

import { JSX, useState } from 'react';
import { Filter } from '@/components/icons';
import { SearchFilter } from '@/components/supportPage/SearchFilter';
import { ActiveFiltersBar } from '@/components/ui/ActiveFiltersBar';
import { FilterPanel } from '@/components/ui/FilterPanel';
import { useMediaQuery } from '@/hooks';
import type { FilterConfig, FilterValues } from '@/types/admin/filters';

interface FilterBarProps {
  t: (key: string) => string;
  filterConfig: FilterConfig[];
  initialValues: FilterValues;
  onSearch: (query: string) => void;
  onFilterChange: (values: FilterValues) => void;
  activeFilters: string[];
  onRemoveFilter: (label: string) => void;
  onReset: () => void;
  resetKey: number;
  showSearch?: boolean;
  className?: string;
}

export const FilterBar = ({
  t,
  filterConfig,
  initialValues,
  onSearch,
  onFilterChange,
  activeFilters,
  onRemoveFilter,
  onReset,
  resetKey,
  showSearch = true,
  className,
}: FilterBarProps): JSX.Element => {
  const isMobile = useMediaQuery('(max-width: 767px)');
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);

  return (
    <div className={className ?? 'flex flex-col gap-2 md:gap-6 lg:max-w-254.5'}>
      <div className="flex flex-col gap-2 md:flex-row md:gap-4">
        <div className="flex justify-between">
          {isMobile && (
            <button
              className="w-12 h-12 rounded-md bg-card flex items-center justify-center mr-3"
              onClick={() => setIsFilterPanelOpen(!isFilterPanelOpen)}
              aria-label="Toggle filters"
              aria-expanded={isFilterPanelOpen}
            >
              <Filter
                className={`w-5.25 h-6 ${
                  isFilterPanelOpen ? 'text-btn' : 'textforeground'
                }`}
              />
            </button>
          )}
          {showSearch && (
            <SearchFilter
              handleFilterChange={onSearch}
              isLabelVisible={false}
              t={t}
              labelClassName="md:w-[304px] lg:w-[501px]"
            />
          )}
        </div>
        <div className="flex w-full">
          {(isFilterPanelOpen || !isMobile) && (
            <FilterPanel
              config={filterConfig}
              onFilterChange={onFilterChange}
              key={resetKey}
              initialValues={initialValues}
              className="md:gap-2"
            />
          )}
        </div>
      </div>
      <ActiveFiltersBar
        activeFilters={activeFilters}
        onReset={onReset}
        onRemoveFilter={onRemoveFilter}
      />
    </div>
  );
};
