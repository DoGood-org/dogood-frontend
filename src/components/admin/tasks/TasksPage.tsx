import { Section } from '@/components/ui/Section';
import { JSX } from 'react';
import { AdminTabs } from '@/components/admin/navigation/AdminTabs';
import { TasksList } from './TasksList';
import { getServerAllTasks, getServerUserTasks } from '@/lib/server/getTasks';
import { IAdminTask, TasksPageProps } from '@/types/admin/tasks';

export const TasksPage = async ({
  searchParams: sp,
  userId,
}: TasksPageProps & { userId?: string }): Promise<JSX.Element> => {
  const page = Math.max(1, Number(sp.page) || 1);
  const limit = Number(sp.limit) || 6;

  const query = {
    page,
    limit,
    search: sp.search as string | undefined,
    category: sp.category as string | undefined,
    status: sp.status as string | undefined,
  };

  const data = userId
    ? await getServerUserTasks(userId, query)
    : await getServerAllTasks(query);

  const tasks: IAdminTask[] = data?.data?.tasks ?? [];
  const pagination = data?.pagination ?? null;

  return (
    <Section
      withContainer={false}
      className="w-full p-4 min-h-156.75 lg:min-h-234.75 mb-15.75 md:mb-8 lg:mb-0 rounded-lg bg-admin-background lg:p-6 pb-[42px] dark:shadow-none lg:shadow-admin"
    >
      <AdminTabs />
      <TasksList tasks={tasks} page={page} pagination={pagination} />
    </Section>
  );
};
