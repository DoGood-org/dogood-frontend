import { FilterOption } from '@/types/admin/filters';

export const getBlockedOptions = (
  t: (key: string) => string
): FilterOption[] => [
  {
    value: 'threeDays',
    label: t('threeDays'),
  },
  {
    value: 'oneWeek',
    label: t('oneWeek'),
  },
  {
    value: 'oneMonth',
    label: t('oneMonth'),
  },
  {
    value: 'custom',
    label: t('custom'),
  },
  {
    value: 'permanent',
    label: t('permanent'),
  },
];
