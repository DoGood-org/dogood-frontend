import React from 'react';
import Pending from '@/components/icons/Pending';
import Approved from '@/components/icons/Approved';
import Rejected from '@/components/icons/Rejected';
import { FilterOption } from '@/types/admin/filters';

export const getReviewsStatusOptions = (
  t: (key: string) => string
): FilterOption[] => [
  {
    value: 'PENDING',
    label: (
      <span className="flex items-center gap-2">
        <Pending /> {t('pending')}
      </span>
    ),
  },
  {
    value: 'APPROVED',
    label: (
      <span className="flex items-center gap-2">
        <Approved /> {t('approved')}
      </span>
    ),
  },
  {
    value: 'REJECTED',
    label: (
      <span className="flex items-center gap-2">
        <Rejected /> {t('rejected')}
      </span>
    ),
  },
];
