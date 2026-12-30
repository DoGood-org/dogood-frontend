import { getTaskByIdService, ITaskApi } from '@/services/taskService';
import { notFound } from 'next/navigation';
import { cache } from 'react';

export const fetchTaskById = cache(
  async (taskId: string): Promise<ITaskApi> => {
    const result = await getTaskByIdService(taskId);

    if (!result.ok) notFound();
    return result.data.data.task;
  }
);
