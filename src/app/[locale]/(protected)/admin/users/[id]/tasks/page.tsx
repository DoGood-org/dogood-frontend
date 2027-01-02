import { TasksPage } from '@/components/admin/tasks/TasksPage';
import { getPrivateMetadata } from '@/data/metadata';
import { Metadata } from 'next';
import { JSX } from 'react';

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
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
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return getPrivateMetadata({
    locale,
    namespace: 'metadata.adminUserTasks',
  });
}

export default async function AdminUserTasksPage({
  params,
  searchParams,
}: PageProps): Promise<JSX.Element> {
  const [{ id }, sp] = await Promise.all([params, searchParams]);

  return <TasksPage searchParams={sp} userId={id} />;
}
