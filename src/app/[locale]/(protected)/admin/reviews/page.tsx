import { ReviewsPage } from '@/components/admin/reviews/ReviewsPage';
import { JSX } from 'react';

interface PageProps {
  searchParams: Promise<{
    page?: string;
    limit?: string;
    search?: string;
    status?: string;
    rating?: string;
    registeredFrom?: string;
    registeredTo?: string;
    sort?: string;
    sortDirection?: string;
  }>;
}
export default async function AdminReviewsPage({
  searchParams,
}: PageProps): Promise<JSX.Element> {
  const sp = await searchParams;
  return <ReviewsPage searchParams={sp} />;
}
