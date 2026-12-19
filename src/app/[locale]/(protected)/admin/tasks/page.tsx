import { TasksPage } from '@/components/admin/tasks/TasksPage';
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
export default async function AdminTasksPage({
  searchParams,
}: PageProps): Promise<JSX.Element> {
  const sp = await searchParams;
  return <TasksPage searchParams={sp} />;
}
