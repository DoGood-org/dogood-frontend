import { UsersPage } from '@/components/admin/users/UsersPage';
import { JSX } from 'react';

interface PageProps {
  searchParams: Promise<{
    page?: string;
    limit?: string;
    name?: string;
    role?: string;
    status?: string;
    registeredFrom?: string;
    registeredTo?: string;
    sort?: string;
    sortDirection?: string;
  }>;
}

export default async function AdminUsersPage({
  searchParams,
}: PageProps): Promise<JSX.Element> {
  const sp = await searchParams;
  return <UsersPage searchParams={sp} />;
}
