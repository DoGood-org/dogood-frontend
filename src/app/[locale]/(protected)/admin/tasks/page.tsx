import { TasksPage } from '@/components/admin/tasks/TasksPage';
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
    namespace: 'metadata.adminTasks',
  });
}
export default async function AdminTasksPage({
  searchParams,
}: PageProps): Promise<JSX.Element> {
  const sp = await searchParams;
  return <TasksPage searchParams={sp} />;
}
