import { ReviewsPage } from '@/components/admin/reviews/ReviewsPage';
import { getPrivateMetadata, LocaleProps } from '@/data/metadata';
import { Metadata } from 'next';
import { JSX } from 'react';

export async function generateMetadata({
  params,
}: LocaleProps): Promise<Metadata> {
  const { locale } = await params;

  return getPrivateMetadata({
    locale,
    namespace: 'metadata.adminReviews',
  });
}

export default async function AdminReviewsPage(): Promise<JSX.Element> {
  return <ReviewsPage />;
}
