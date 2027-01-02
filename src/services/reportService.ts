import { fetchFromApi, FetchResult } from '@/lib/api/apiFetcher';
import { apiRoutes } from '@/lib/server/apiRoutes';
import {
  IUpdateUserReportStatusResponse,
  ReportStatus,
} from '@/types/admin/reports';

/**
 * Update a report's status.
 * PATCH /admin/reports/:id/status   { status: "REVIEWED" | "RESOLVED" }
 */
export const changeReportStatusService = async (
  id: string | number,
  status: ReportStatus | string
): Promise<FetchResult<IUpdateUserReportStatusResponse>> => {
  return fetchFromApi<IUpdateUserReportStatusResponse>(
    apiRoutes.admin.changeReportStatus(String(id)),
    {
      method: 'PATCH',
      data: { status },
      auth: true,
    }
  );
};
