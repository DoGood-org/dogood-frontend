import { IGetAllUsersResponse } from '@/types/admin';
import { headers } from 'next/headers';

export const getServerAllUsers =
  async (): Promise<IGetAllUsersResponse | null> => {
    const h = await headers();
    const cookie = h.get('cookie') ?? '';

    const cleanBackend = process.env.NEXT_PUBLIC_API_URL!.replace(/\/+$/, '');

    const res = await fetch(`${cleanBackend}/admin/users`, {
      method: 'GET',
      headers: {
        Cookie: cookie,
      },
      cache: 'no-store',
    });

    if (!res.ok) {
      return null;
    }

    const data = await res.json();
    return data;
  };
