// ReportListSwitch.tsx
'use client';

import { JSX } from 'react';
import { useMediaQuery } from '@/hooks';
import { ReportListDesk } from './ReportListDesk';
import { ReportListMob } from './ReportListMob';
import { ReportListProps } from '@/types/admin';

export const ReportListSwitch = (props: ReportListProps): JSX.Element => {
  const isMobile = useMediaQuery('(max-width: 767px)');

  return isMobile ? (
    <ReportListMob {...props} />
  ) : (
    <ReportListDesk {...props} />
  );
};
