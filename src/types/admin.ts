import { DateRange } from 'react-day-picker';
import { TaskProps } from './accountType';
import { UserOrganization } from './organization';
import { ReviewProps } from './reviewType';
import { FormLocation } from './settings';
import { CSSProperties, JSX, RefObject } from 'react';
import { IReportItem } from './reportType';
import { TaskStatus } from './tasks.type';
import { TaskCategoryEnum } from './createTask.type';
export interface IAdminOrganizations {
  id: string;
  name: string;
  avatar: string;
  description?: string;
  email?: string;
  phoneNumber?: string;
  location?: FormLocation;
  locationId?: number;
  stripeCustomerId?: string;
  tasks?: TaskProps[] | [];
  reviews?: ReviewProps[];
  reviewsWrittenOrg?: ReviewProps[];
  members?: UserOrganization[];
  moreInfo?: string;
  _count: { members: number };
}

export interface IAdminPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface IAdminOrganizationsResponse {
  data: IAdminOrganizations[];
  pagination: IAdminPagination;
}

export type OrganizationListProps = {
  organizations: IAdminOrganizations[];
  pagination: IAdminPagination | null;
  page: number;
  isDesktop: boolean;
  isFetchingMore: boolean;
  loadMoreRef: RefObject<HTMLLIElement | null>;
  onPageChange: (page: number) => void;
};

/** -------------------admin reviews ------------------- */
export type TargetType = 'PLATFORM' | 'USER' | 'ORGANIZATION';
export type ReviewStatus = 'PENDING' | 'APPROVED' | 'REJECTED';
export type AuthorType = 'USER' | 'SYSTEM';

export interface ReviewsQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  rating?: string;
  registeredFrom?: string;
  registeredTo?: string;
  sort?: 'name' | 'email' | 'role' | 'createdAt';
  sortDirection?: 'asc' | 'desc';
}
export interface IReviewAuthor {
  id: string;
  name: string;
  avatar: string | null;
  email?: string | null;
}
export interface IReviewTargetName {
  id: string;
  name: string;
  avatar: string | null;
}
export interface IAdminReviews {
  id: string;
  rating: number;
  comment: string;
  authorType: AuthorType;
  authorUserId: string | null;
  authorOrganizationId: string | null;
  targetType: TargetType;
  targetOrganizationId: string | null;
  status: ReviewStatus;
  createdAt: string;
  updatedAt: string;
  targetName: IReviewTargetName;
  author: IReviewAuthor;
}

export interface ModalReviewsControls {
  isOpen: boolean;
  setIsOpen: (arg0: boolean) => void;
  review: IAdminReviews;
}
export interface ReviewsPageProps {
  searchParams: {
    page?: string;
    limit?: string;
    search?: string;
    status?: string;
    rating?: string;
    registeredFrom?: string;
    registeredTo?: string;
    sort?: string;
    sortDirection?: string;
  };
}
export interface IGetAllReviewsResponse {
  status: string;
  code: string;
  data: {
    reviews: IAdminReviews[];
  };
}
export interface IDeleteReviewResponse {
  status: string;
  code: string;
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
export type FilterPanelProps = {
  config: FilterConfig[];
  onFilterChange?: (filters: FilterValues) => void;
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
export type ActionConfig = {
  id: string;
  icon: React.ElementType;
  label: string;
  href?: string;
  action?: () => void;
};
export interface ReviewsListProps {
  reviews: IAdminReviews[];
  itemsPerSlide?: number;
}

type BaseProps = {
  className?: string;
  placeholder?: string;
  numberOfMonths?: number;
  disabled?: boolean;
  align?: 'start' | 'center' | 'end';
};

export type DatePickerRangeProps = BaseProps & {
  mode: 'range';
  value?: DateRange;
  onChange: (value: DateRange | undefined) => void;
};

export type DatePickerSingleProps = BaseProps & {
  mode: 'single';
  value?: Date;
  onChange: (value: Date | undefined) => void;
};

export type DatePickerProps = DatePickerRangeProps | DatePickerSingleProps;

export type DateRangePickerProps = Omit<DatePickerRangeProps, 'mode'>;

export interface TargetTypeBadgeProps {
  targetType: string;
  className?: string;
  iconClassName?: string;
  isTargetType?: boolean;
}
/** -------------------admin tasks ------------------- */
export interface IAdminTask {
  id: string;
  image: string | null;
  title: string;
  location: {
    name: string;
    country: string;
    region: string;
    city: string;
  };
  organizedBy: {
    avatar: string | null;
    id: string;
    name: string;
    type: 'USER' | 'ORGANIZATION';
  };
  status: TaskStatus;
  categories: TaskCategoryEnum[];
}
export interface TasksQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  status?: string;
}
export interface IGetAllTasksAdminResponse {
  status: string;
  code: string;
  data: {
    tasks: IAdminTask[];
  };
  pagination: IPagination;
}
export interface TasksPageProps {
  searchParams: {
    page?: number;
    limit?: number;
    search?: string;
    category?: string;
    status?: string;
  };
}
export interface TasksListProps {
  tasks: IAdminTask[];
  page: number;
  pagination: IPagination | null;
  itemsPerSlide?: number;
}
export interface CategoryIconsProps {
  categories?: readonly (string | null | undefined)[] | null;
  sizeClassName?: string;
  iconClassName?: string;
  className?: string;
}
/** -------------------admin users ------------------- */
export type UserStatus = 'ACTIVE' | 'BANNED';
export type UserRole = 'ADMIN' | 'USER';
export interface IAdminUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  avatar: string | null;
  createdAt: string;
}

export interface IPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface UsersPageProps {
  searchParams: {
    page?: string;
    limit?: string;
    name?: string;
    role?: string;
    status?: string;
    registeredFrom?: string;
    registeredTo?: string;
    sort?: string;
    sortDirection?: string;
  };
}
export interface UsersListProps {
  users: IAdminUser[];
  page: number;
  pagination: IPagination | null;
  itemsPerSlide?: number;
}

export interface IGetAllUsersResponse {
  status: string;
  code: string;
  data: {
    users: IAdminUser[];
  };
  pagination: IPagination;
}

export interface UsersQueryParams {
  page?: number;
  limit?: number;
  name?: string;
  role?: string;
  status?: string;
  registeredFrom?: string;
  registeredTo?: string;
  sort?: 'name' | 'email' | 'role' | 'createdAt';
  sortDirection?: 'asc' | 'desc';
}
export interface CustomDurationValue {
  days: string;
  weeks: string;
  months: string;
}

export interface CustomDurationInputsProps {
  value: CustomDurationValue;
  onChange: (value: CustomDurationValue) => void;
  labels: {
    days: string;
    weeks: string;
    months: string;
  };
}
export interface IDeleteTaskResponse {
  status: string;
  code: string;
}
/** -------------------admin reports ------------------- */
export type ReportStatus = 'PENDING' | 'REVIEWED' | 'RESOLVED';
export interface IGetAllUserReportsResponse {
  status: 'success';
  code: string;
  data: { reports: IReportItem[] };
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}
export interface ReportPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface ReportListProps {
  reports: IReportItem[];
  page: number;
  pagination: ReportPagination | null;
  itemsPerSlide?: number;
}
export interface UserReportsQueryParams {
  page?: number;
  limit?: number;
}

export interface IUpdateUserReportStatusResponse {
  status: 'success';
  code: string;
  data: IReportItem;
}
