export interface IPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export type ReportPagination = IPagination;

// ─────────────────────────────────────────────────────────────
// Generic API response wrappers
// ─────────────────────────────────────────────────────────────
export interface IApiResponse<T = unknown> {
  status: string;
  code: string;
  data: T;
}

export interface IPaginatedResponse<T> extends IApiResponse<T> {
  pagination: IPagination;
}

/** Simple success/delete response*/
export interface IDeleteResponse {
  status: string;
  code: string;
}

// ─────────────────────────────────────────────────────────────
// Shared user/author reference
// ─────────────────────────────────────────────────────────────
export interface IReviewAuthor {
  id: string;
  name: string;
  avatar: string | null;
  email?: string | null;
}

/** Lightweight name+avatar reference (targets, organizers, etc.) */
export interface IEntityRef {
  id: string;
  name: string;
  avatar: string | null;
}

export type IReviewTargetName = IEntityRef;

export interface HeaderItem {
  label: string;
}

// ─────────────────────────────────────────────────────────────
// Shared date-range filter
// ─────────────────────────────────────────────────────────────
export interface DateRange {
  from?: Date;
  to?: Date;
}

// ─────────────────────────────────────────────────────────────
// Shared "page searchParams" shape
// ─────────────────────────────────────────────────────────────
export type SearchParams = Record<string, string | undefined>;
