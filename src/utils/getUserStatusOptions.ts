import { FilterOption } from '@/types/admin';

export const getUserStatusOptions = (
  t: (key: string) => string
): FilterOption[] => [
  { value: 'ACTIVE', label: t('activeUsers') },
  { value: 'BANNED', label: t('bannedUsers') },
];
