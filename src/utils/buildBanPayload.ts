import {
  BanType,
  CustomDurationValue,
  IBanUserRequest,
} from '@/types/admin/users';

const MAP: Record<string, BanType> = {
  threeDays: 'THREE_DAYS',
  oneWeek: 'ONE_WEEK',
  oneMonth: 'ONE_MONTH',
  custom: 'CUSTOM',
  permanent: 'PERMANENT',
};

const customDurationToMs = (d: CustomDurationValue): number => {
  const days = Number(d.days) || 0;
  const weeks = Number(d.weeks) || 0;
  const months = Number(d.months) || 0;
  return (days + weeks * 7 + months * 30) * 24 * 60 * 60 * 1000;
};

export const buildBanPayload = (
  selected: string,
  reason: string,
  custom: CustomDurationValue
): {
  payload?: IBanUserRequest;
  error?: 'invalidCustomDuration' | 'reasonRequired';
} => {
  const banType = MAP[selected];
  if (!banType) return { error: 'reasonRequired' };

  const trimmedReason = reason.trim();
  if (!trimmedReason) return { error: 'reasonRequired' };

  if (banType !== 'CUSTOM') {
    return { payload: { banType, reason: trimmedReason } };
  }

  const ms = customDurationToMs(custom);
  if (ms <= 0) return { error: 'invalidCustomDuration' };

  return {
    payload: {
      banType,
      reason: trimmedReason,
      expiresAt: new Date(Date.now() + ms).toISOString(),
    },
  };
};
