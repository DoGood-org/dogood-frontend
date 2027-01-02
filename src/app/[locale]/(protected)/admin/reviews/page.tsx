import { ReviewsPage } from '@/components/admin/reviews/ReviewsPage';
import { getPrivateMetadata, LocaleProps } from '@/data/metadata';
import { Metadata } from 'next';
import { JSX } from 'react';
interface PageProps {
  searchParams: Promise<{
    page?: number;
    limit?: number;
    search?: string;
    category?: string;
    status?: string;
  }>;
}
export async function generateMetadata({
  params,
}: LocaleProps): Promise<Metadata> {
  const { locale } = await params;

  return getPrivateMetadata({
    locale,
    namespace: 'metadata.adminReviews',
  });
}

export default async function AdminReviewsPage({
  searchParams,
}: PageProps): Promise<JSX.Element> {
  const sp = await searchParams;

  return <ReviewsPage searchParams={sp} />;
}
