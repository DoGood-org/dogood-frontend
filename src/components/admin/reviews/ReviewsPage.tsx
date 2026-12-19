import { JSX } from 'react';
import { Section } from '@/components/ui/Section';
import { ReviewsList } from './ReviewsList';
import { IAdminReviews, ReviewsPageProps } from '@/types/admin';
import { getServerAllReviews } from '@/lib/server/getReviews';

export const ReviewsPage = async ({
  searchParams: sp,
}: ReviewsPageProps): Promise<JSX.Element> => {
  const page = Math.max(1, Number(sp.page) || 1);
  const limit = Number(sp.limit) || 6;

  const data = await getServerAllReviews({
    page,
    limit,
    search: sp.search,
    status: sp.status,
    rating: sp.rating,
    registeredFrom: sp.registeredFrom,
    registeredTo: sp.registeredTo,
    sort: sp.sort as 'name' | 'email' | 'role' | 'createdAt' | undefined,
    sortDirection: sp.sortDirection as 'asc' | 'desc' | undefined,
  });

  const reviews: IAdminReviews[] = data?.data?.reviews ?? [];
  // const pagination = data?.data?.pagination ?? null;
  return (
    <Section
      withContainer={false}
      className="w-full p-4 min-h-[627px] md:min-h-[756px] mb-[63px] md:mb-8 lg:mb-0 rounded-lg bg-admin-background lg:p-6 pb-[42px] dark:shadow-none lg:shadow-admin"
    >
      <ReviewsList reviews={reviews} />
    </Section>
  );
};
