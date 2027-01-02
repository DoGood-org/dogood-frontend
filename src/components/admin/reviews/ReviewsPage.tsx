import { JSX } from 'react';
import { Section } from '@/components/ui/Section';
import { ReviewsList } from './ReviewsList';
import {
  getServerAllReviews,
  getServerUserReviews,
} from '@/lib/server/getReviews';
import { IAdminReviews, ReviewsPageProps } from '@/types/admin/reviews';

export const ReviewsPage = async ({
  searchParams: sp,
  userId,
}: ReviewsPageProps & { userId?: string }): Promise<JSX.Element> => {
  const page = Math.max(1, Number(sp.page) || 1);
  const limit = Number(sp.limit) || 6;

  const query = {
    page,
    limit,
    search: sp.search as string | undefined,
    status: sp.status as string | undefined,
    rating: sp.rating as string | undefined,
    registeredFrom: sp.registeredFrom as string | undefined,
    registeredTo: sp.registeredTo as string | undefined,
    sort: sp.sort as 'name' | 'email' | 'role' | 'createdAt' | undefined,
    sortDirection: sp.sortDirection as 'asc' | 'desc' | undefined,
  };

  const data = userId
    ? await getServerUserReviews(userId, query)
    : await getServerAllReviews(query);

  const reviews: IAdminReviews[] = data?.data?.reviews ?? [];
  const pagination = data?.pagination ?? null;

  return (
    <Section
      withContainer={false}
      className="w-full p-4 min-h-[627px] md:min-h-[756px] mb-[63px] md:mb-8 lg:mb-0 rounded-lg bg-admin-background lg:p-6 pb-[42px] dark:shadow-none lg:shadow-admin"
    >
      <ReviewsList reviews={reviews} page={page} pagination={pagination} />
    </Section>
  );
};
