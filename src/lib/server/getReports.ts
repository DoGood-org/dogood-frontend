import { headers } from 'next/headers';
import { apiRoutes } from './apiRoutes';
import {
  IGetAllUserReportsResponse,
  UserReportsQueryParams,
} from '@/types/admin/reports';

export const getServerAllUserReports = async (
  params: UserReportsQueryParams = {}
): Promise<IGetAllUserReportsResponse | null> => {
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
  const url = `${cleanBackend}${apiRoutes.admin.getAllReports}${qs ? `?${qs}` : ''}`;

  const res = await fetch(url, {
    method: 'GET',
    headers: { Cookie: cookie },
    cache: 'no-store',
  });

  if (!res.ok) return null;

  return res.json();
};

export const getServerUserReports = async (
  userId: string,
  params: UserReportsQueryParams = {}
): Promise<IGetAllUserReportsResponse | null> => {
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
  const url = `${cleanBackend}${apiRoutes.admin.getUserReports(userId)}${qs ? `?${qs}` : ''}`;

  const res = await fetch(url, {
    method: 'GET',
    headers: { Cookie: cookie },
    cache: 'no-store',
  });

  if (!res.ok) return null;

  return res.json();
};
