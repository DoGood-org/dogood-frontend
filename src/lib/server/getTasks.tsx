import { headers } from 'next/headers';
import { apiRoutes } from './apiRoutes';
import {
  IGetAllTasksAdminResponse,
  TasksQueryParams,
} from '@/types/admin/tasks';

export const getServerAllTasks = async (
  params: TasksQueryParams = {}
): Promise<IGetAllTasksAdminResponse | null> => {
  const h = await headers();
  const cookie = h.get('cookie') ?? '';

  const cleanBackend = process.env.NEXT_PUBLIC_API_URL!.replace(/\/+$/, '');

  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.set(key, String(value));
    }
  });

  const qs = query.toString();
  const url = `${cleanBackend}${apiRoutes.admin.getAllTasks}${qs ? `?${qs}` : ''}`;

  const res = await fetch(url, {
    method: 'GET',
    headers: { Cookie: cookie },
    cache: 'no-store',
  });

  if (!res.ok) return null;

  return res.json();
};

export const getServerUserTasks = async (
  userId: string,
  params: TasksQueryParams = {}
): Promise<IGetAllTasksAdminResponse | null> => {
  const h = await headers();
  const cookie = h.get('cookie') ?? '';

  const cleanBackend = process.env.NEXT_PUBLIC_API_URL!.replace(/\/+$/, '');

  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.set(key, String(value));
    }
  });

  const qs = query.toString();
  const url = `${cleanBackend}${apiRoutes.admin.getUserTasks(userId)}${qs ? `?${qs}` : ''}`;

  const res = await fetch(url, {
    method: 'GET',
    headers: { Cookie: cookie },
    cache: 'no-store',
  });

  if (!res.ok) return null;

  return res.json();
};
