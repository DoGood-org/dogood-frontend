import React from 'react';
import Pending from '@/components/icons/Pending';
import Approved from '@/components/icons/Approved';
import Rejected from '@/components/icons/Rejected';
import { FilterOption } from '@/types/admin';
// const statusOptions = [
//   { value: 'pending', label: t('pending') },
//   { value: 'reviewed', label: t('reviewed') },
//   { value: 'resolved', label: t('resolved') },
// ];
export const getStatusReportOptions = (
  t: (key: string) => string
): FilterOption[] => [
  {
    value: 'Pending',
    label: (
      <span className="flex items-center gap-2">
        <Pending /> {t('pending')}
      </span>
    ),
  },
  {
    value: 'Resolved',
    label: (
      <span className="flex items-center gap-2">
        <Approved /> {t('resolved')}
      </span>
    ),
  },
  {
    value: 'Reviewed',
    label: (
      <span className="flex items-center gap-2">
        <Rejected /> {t('reviewed')}
      </span>
    ),
  },
];
