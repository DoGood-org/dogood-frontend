import type { useTranslations } from 'next-intl';
import type { ReportStatus } from '@/types/admin/reports';

const STATUS_KEYS: Record<ReportStatus, string> = {
  PENDING: 'pending',
  REVIEWED: 'reviewed',
  RESOLVED: 'resolved',
};

export const getStatusLabel = (
  status: ReportStatus,
  t: ReturnType<typeof useTranslations>
): string => {
  const key = STATUS_KEYS[status];
  return key && t.has(key) ? t(key) : status;
};
