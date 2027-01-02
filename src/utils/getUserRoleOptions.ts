import { FilterOption } from '@/types/admin/filters';

export const getUserRoleOptions = (
  t: (key: string) => string
): FilterOption[] => [
  { value: 'USER', label: t('roleUser') },
  { value: 'ADMIN', label: t('roleAdmin') },
  { value: 'MODERATOR', label: t('roleModerator') },
  { value: 'SUPPORT', label: t('roleSupport') },
];
