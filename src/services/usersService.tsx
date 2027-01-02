import { fetchFromApi, FetchResult } from '@/lib/api/apiFetcher';
import { apiRoutes } from '@/lib/server/apiRoutes';
import { IDeleteResponse } from '@/types/admin/shared';
import {
  IBanUserRequest,
  IBanUserResponse,
  IChangeUserRoleResponse,
  IUnbanUserResponse,
  UserRole,
} from '@/types/admin/users';

export const deleteUserService = async (
  id: string | number
): Promise<FetchResult<IDeleteResponse>> => {
  return fetchFromApi<IDeleteResponse>(apiRoutes.admin.deleteUser(id), {
    method: 'DELETE',
    auth: true,
  });
};

export const changeUserRoleService = async (
  userId: string,
  role: UserRole | string
): Promise<FetchResult<IChangeUserRoleResponse>> => {
  return fetchFromApi<IChangeUserRoleResponse>(
    apiRoutes.admin.changeUserRole(userId),
    { method: 'PATCH', auth: true, data: { role } }
  );
};

export const banUserService = async (
  userId: string,
  payload: IBanUserRequest
): Promise<FetchResult<IBanUserResponse>> => {
  return fetchFromApi<IBanUserResponse>(apiRoutes.admin.banUser(userId), {
    method: 'POST',
    auth: true,
    data: payload,
  });
};

export const unbanUserService = async (
  userId: string
): Promise<FetchResult<IUnbanUserResponse>> => {
  return fetchFromApi<IUnbanUserResponse>(apiRoutes.admin.unbanUser(userId), {
    method: 'DELETE',
    auth: true,
  });
};
