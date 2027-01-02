import type {
  IDeleteResponse,
  IEntityRef,
  IPaginatedResponse,
  IPagination,
  IReviewAuthor,
} from './shared';

export type TargetType = 'PLATFORM' | 'USER' | 'ORGANIZATION';
export type ReviewStatus = 'PENDING' | 'APPROVED' | 'REJECTED';
export type AuthorType = 'USER' | 'SYSTEM';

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
  targetName: IEntityRef;
  author: IReviewAuthor;
}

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

export type ReviewsPageProps = {
  searchParams: ReviewsQueryParams;
};

export type IGetAllReviewsResponse = IPaginatedResponse<{
  reviews: IAdminReviews[];
}>;

export type IDeleteReviewResponse = IDeleteResponse;

export interface ModalReviewsControls {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  review: IAdminReviews;
}

export interface ReviewsListProps {
  reviews: IAdminReviews[];
  page: number;
  pagination: IPagination | null;
  itemsPerSlide?: number;
}

export interface TargetTypeBadgeProps {
  targetType: string;
  className?: string;
  iconClassName?: string;
  isTargetType?: boolean;
}
