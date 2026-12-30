import { UsersList } from '@/components/userReviews/UsersList';
import { getPrivateMetadata, LocaleProps } from '@/data/metadata';
import { Metadata } from 'next';
import React from 'react';

export async function generateMetadata({
  params,
}: LocaleProps): Promise<Metadata> {
  const { locale } = await params;

  return getPrivateMetadata({
    locale,
    namespace: 'metadata.reviews',
    robots: {
      index: false,
      follow: false,
    },
  });
}

const ReviewsPage: React.FC = () => {
  return <UsersList />;
};

export default ReviewsPage;
