import { headers } from 'next/headers';
import { apiRoutes } from './apiRoutes';
import { IGetAllUsersResponse, UsersQueryParams } from '@/types/admin/users';

export const getServerAllUsers = async (
  params: UsersQueryParams = {}
): Promise<IGetAllUsersResponse | null> => {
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
  const url = `${cleanBackend}${apiRoutes.admin.getAllUsers}${qs ? `?${qs}` : ''}`;

  const res = await fetch(url, {
    method: 'GET',
    headers: { Cookie: cookie },
    cache: 'no-store',
  });

  if (!res.ok) return null;

  return res.json();
};
