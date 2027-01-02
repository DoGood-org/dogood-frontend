import type { CSSProperties, JSX } from 'react';
import type { DateRange } from './shared';

export interface FilterOption {
  value: string;
  label: string | JSX.Element;
}

export type FilterValues = {
  status?: string;
  rating?: string;
  category?: string;
  role?: string;
  dateRange?: DateRange;
  date?: Date;
  [key: string]: string | Date | DateRange | undefined;
};

export type SelectFilterConfig = {
  type: 'select';
  key: string;
  placeholderKey: string;
  placeholder?: string;
  options: FilterOption[];
  triggerClassName?: string;
};

export type DateFilterConfig = Omit<DatePickerProps, 'value' | 'onChange'> & {
  type: 'date';
  key: string;
};

export type FilterConfig = SelectFilterConfig | DateFilterConfig;

export type FilterPanelProps = {
  config: FilterConfig[];
  onFilterChange?: (filters: FilterValues) => void;
};

export interface FilterSelectProps {
  value: string;
  onValueChange: (value: string) => void;
  options: FilterOption[];
  translationNamespace?: string;
  placeholderKey?: string;
  placeholder?: string;
  triggerClassName?: string;
  contentClassName?: string;
  triggerStyle?: CSSProperties;
  disabled?: boolean;
}

export interface ActiveFiltersBarProps {
  activeFilters: string[];
  onReset: () => void;
  onRemoveFilter?: (value: string) => void;
  className?: string;
  allLabel?: string;
}

export interface ButtonsPanelProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export type ActionConfig = {
  id: string;
  icon: React.ElementType;
  label: string;
  href?: string;
  action?: () => void;
};

// ─────────────────────────────────────────────────────────────
// Date picker
// ─────────────────────────────────────────────────────────────
type DatePickerBaseProps = {
  className?: string;
  placeholder?: string;
  numberOfMonths?: number;
  disabled?: boolean;
  align?: 'start' | 'center' | 'end';
};

export type DatePickerRangeProps = DatePickerBaseProps & {
  mode: 'range';
  value?: DateRange;
  onChange: (value: DateRange | undefined) => void;
};

export type DatePickerSingleProps = DatePickerBaseProps & {
  mode: 'single';
  value?: Date;
  onChange: (value: Date | undefined) => void;
};

export type DatePickerProps = DatePickerRangeProps | DatePickerSingleProps;

export type DateRangePickerProps = Omit<DatePickerRangeProps, 'mode'>;

// ─────────────────────────────────────────────────────────────
// Generic search input (from reports file)
// ─────────────────────────────────────────────────────────────
export interface SearchInputProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  className?: string;
  debounceDelay?: number;
}

// ─────────────────────────────────────────────────────────────
// Generic button controls (from reports file)
// ─────────────────────────────────────────────────────────────
export interface ButtonControlsProps {
  onReject?: () => void;
  onApprove?: () => void;
  className?: string;
  buttonClassName?: string;
  rejectLabel?: string;
  approveLabel?: string;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
}

// ─────────────────────────────────────────────────────────────
// Generic render helpers (from reports file)
// ─────────────────────────────────────────────────────────────
export interface RenderFieldProps {
  label?: string;
  value: React.ReactNode;
  className?: string;
  labelClassName?: string;
  valueClassName?: string;
}

export interface RenderRowProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export interface RenderUserProps {
  user: import('./shared').IReviewAuthor;
  className?: string;
  imgClassName?: string;
  isRenderNameOnly?: boolean;
}
