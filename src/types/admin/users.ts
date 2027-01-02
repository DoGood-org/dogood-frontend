import type { IPaginatedResponse, IPagination } from './shared';

export type UserStatus = 'ACTIVE' | 'BANNED';
export type UserRole = 'ADMIN' | 'USER' | 'SUPPORT' | 'MODERATOR';

export interface IAdminUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  avatar: string | null;
  createdAt: string;
}

export interface UsersQueryParams {
  page?: number;
  limit?: number;
  name?: string;
  role?: string;
  status?: string;
  registeredFrom?: string;
  registeredTo?: string;
  sort?: 'name' | 'email' | 'role' | 'createdAt';
  sortDirection?: 'asc' | 'desc';
}

export type UsersPageProps = {
  searchParams: UsersQueryParams;
};

export type IGetAllUsersResponse = IPaginatedResponse<{
  users: IAdminUser[];
}>;

export interface UsersListProps {
  users: IAdminUser[];
  page: number;
  pagination: IPagination | null;
  itemsPerSlide?: number;
}
export interface IChangeUserRoleData {
  user: IAdminUser;
}
export interface IChangeUserRoleResponse {
  status: 'success' | 'error';
  code: string;
  data: IChangeUserRoleData;
}
// ─────────────────────────────────────────────────────────────
// Custom duration inputs (users/bans feature)
// ─────────────────────────────────────────────────────────────
export interface CustomDurationValue {
  days: string;
  weeks: string;
  months: string;
}

export interface CustomDurationInputsProps {
  value: CustomDurationValue;
  onChange: (value: CustomDurationValue) => void;
  labels: {
    days: string;
    weeks: string;
    months: string;
  };
}

// ── ban / unban ────────────────────────────────────────────────

export type BanType =
  | 'THREE_DAYS'
  | 'ONE_WEEK'
  | 'ONE_MONTH'
  | 'CUSTOM'
  | 'PERMANENT';

export interface IBanUserRequest {
  banType: BanType;
  reason: string;
  expiresAt?: string;
}

export interface IUserBan {
  id: string;
  banType: BanType;
  banReason: string;
  banExpiresAt: string | null;
  bannedAt: string;
  bannedBy: { id: string; name: string };
  unbannedAt: string | null;
  unbannedBy: { id: string; name: string } | null;
}

export interface IBanUserData {
  user: IAdminUser;
  ban: IUserBan;
}

export interface IUnbanUserData {
  user: IAdminUser;
}

export interface IBanUserResponse {
  status: 'success' | 'error';
  code: string;
  data: IBanUserData;
}

export interface IUnbanUserResponse {
  status: 'success' | 'error';
  code: string;
  data: IUnbanUserData;
}
