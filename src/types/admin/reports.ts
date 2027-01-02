import type {
  IApiResponse,
  IPaginatedResponse,
  IPagination,
  IReviewAuthor,
} from './shared';

export type ReportStatus = 'PENDING' | 'REVIEWED' | 'RESOLVED';

export interface IReportItem {
  id: string;
  reportedUser: IReviewAuthor;
  reportedBy: IReviewAuthor;
  reason: string;
  status: ReportStatus;
  date: string;
}

export interface UserReportsQueryParams {
  page?: number;
  limit?: number;
}

export type UserReportsPageProps = {
  searchParams: UserReportsQueryParams;
};

export type IGetAllUserReportsResponse = IPaginatedResponse<{
  reports: IReportItem[];
}>;

export type IUpdateUserReportStatusResponse = IApiResponse<IReportItem>;

export interface ModalReportControls {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  report: IReportItem;
}

export interface ReportListProps {
  reports: IReportItem[];
  page: number;
  pagination: IPagination | null;
  itemsPerSlide?: number;
}

export interface ReportListDeskProps {
  reports: IReportItem[];
}

export interface ReportDetailsMobProps {
  setIsOpen: (open: boolean) => void;
  report: IReportItem;
}
