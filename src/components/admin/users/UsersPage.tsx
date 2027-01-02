import { Section } from '@/components/ui/Section';
import { JSX } from 'react';
import { AdminTabs } from '@/components/admin/navigation/AdminTabs';
import { UsersList } from './UsersList';
import { getServerAllUsers } from '@/lib/server/getUsers';
import { IAdminUser, UsersPageProps } from '@/types/admin/users';

export const UsersPage = async ({
  searchParams: sp,
}: UsersPageProps): Promise<JSX.Element> => {
  const page = Math.max(1, Number(sp.page) || 1);
  const limit = Number(sp.limit) || 6;

  const data = await getServerAllUsers({
    page,
    limit,
    name: sp.name,
    role: sp.role,
    status: sp.status,
    registeredFrom: sp.registeredFrom,
    registeredTo: sp.registeredTo,
    sort: sp.sort as 'name' | 'email' | 'role' | 'createdAt' | undefined,
    sortDirection: sp.sortDirection as 'asc' | 'desc' | undefined,
  });

  const users: IAdminUser[] = data?.data?.users ?? [];
  const pagination = data?.pagination ?? null;

  return (
    <Section
      withContainer={false}
      className="w-full p-4 min-h-156.75 lg:min-h-234.75 mb-15.75 md:mb-8 lg:mb-0 rounded-lg bg-admin-background lg:p-6 pb-[42px] dark:shadow-none lg:shadow-admin"
    >
      <AdminTabs />
      <UsersList users={users} page={page} pagination={pagination} />
    </Section>
  );
};
