import { ReviewsPage } from '@/components/admin/reviews/ReviewsPage';
import { getPrivateMetadata } from '@/data/metadata';
import { Metadata } from 'next';
import { JSX } from 'react';

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
  searchParams: Promise<{
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
    rating?: string;
    registeredFrom?: string;
    registeredTo?: string;
    sort?: 'name' | 'email' | 'role' | 'createdAt';
    sortDirection?: 'asc' | 'desc';
  }>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return getPrivateMetadata({
    locale,
    namespace: 'metadata.adminUserReviews',
  });
}

export default async function AdminUserReviewsPage({
  params,
  searchParams,
}: PageProps): Promise<JSX.Element> {
  const [{ id }, sp] = await Promise.all([params, searchParams]);

  return <ReviewsPage searchParams={sp} userId={id} />;
}
