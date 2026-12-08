import { fetchFromApi, FetchResult } from '@/lib/api/apiFetcher';
import { IGetAllReviewsResponse, ReviewStatus } from '@/types/admin';
import { IReviewsListApiResponse } from '@/types/globalReviews';
import { ReviewsFormData } from '@/types/globalReviews';

export const sendReview = async (
  formData: ReviewsFormData
): Promise<FetchResult<ReviewsFormData>> => {
  return await fetchFromApi<ReviewsFormData>('/reviews/users', {
    method: 'POST',
    data: formData,
    auth: true,
  });
};

export const getPlatformReviews = async (): Promise<
  FetchResult<IReviewsListApiResponse>
> => {
  return fetchFromApi<IReviewsListApiResponse>('/reviews/platform', {
    method: 'GET',
  });
};

/**
 * Update a review's status.
 * PATCH /review/admin/:id/status   { status: "APPROVED" | "REJECTED" }
 */
export const changeReviewStatusService = async (
  id: string | number,
  status: ReviewStatus | string
): Promise<FetchResult<IGetAllReviewsResponse>> => {
  return fetchFromApi<IGetAllReviewsResponse>(`/reviews/admin/${id}/status`, {
    method: 'PATCH',
    data: {
      status,
    },
    auth: true,
  });
};
