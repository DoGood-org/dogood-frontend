'use client';

import LockIcon from '@/components/icons/LockIcon';
import { Button } from '@/components/ui/Button';
import { useRouter } from '@/i18n/navigation';
import { DeleteModalControls } from '@/types/userReviewsType';
import { useTranslations } from 'next-intl';
import React, { JSX, useState } from 'react';
import { toast } from 'react-toastify';
import { CloseIcon, InfinityIcon } from '@/components/icons';
import { getBlockedOptions } from '@/utils/getBlockedOptions';
import { FilterSelect } from '@/components/ui/FilterSelect';
import { CustomDurationInputs } from './CustomDurationInputs';
import { CustomDurationValue } from '@/types/admin/users';
import { Textarea } from '@/components/ui/Textarea';
import { banUserService } from '@/services/usersService';
import { buildBanPayload } from '@/utils/buildBanPayload';

export const BlockUserForm: React.FC<DeleteModalControls> = ({
  userId,
  setIsOpen,
}): JSX.Element => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const t = useTranslations('adminUsers');
  const router = useRouter();
  const blockedOptions = getBlockedOptions(t);

  const [selectedBlockedStatus, setSelectedBlockedStatus] =
    useState<string>('threeDays');

  const [reason, setReason] = useState<string>('');

  const [customDuration, setCustomDuration] = useState<CustomDurationValue>({
    days: '',
    weeks: '',
    months: '',
  });

  const handleBlockUser = async (): Promise<void> => {
    if (isSubmitting || !userId) return;

    const { payload, error } = buildBanPayload(
      selectedBlockedStatus,
      reason,
      customDuration
    );

    if (error === 'reasonRequired') {
      toast.error(t('banReasonRequired'));
      return;
    }
    if (error === 'invalidCustomDuration') {
      toast.error(t('banInvalidDuration'));
      return;
    }
    if (!payload) return;

    setIsSubmitting(true);
    try {
      const result = await banUserService(userId, payload);

      if (
        !result.ok ||
        result.data?.status !== 'success' ||
        result.data?.data?.user == null
      ) {
        toast.error(t('banErr'));
        return;
      }

      toast.success(t('banSuccess'));
      setIsOpen(false);
      router.refresh();
    } catch (err) {
      console.error(err);
      toast.error(t('banErr'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderSelectionDetail = (): JSX.Element | null => {
    if (selectedBlockedStatus === 'permanent') {
      return (
        <div className="flex flex-1 bg-card h-12 justify-center items-center">
          <InfinityIcon className="w-6 h-6 fill-foreground" />
        </div>
      );
    }

    if (selectedBlockedStatus === 'custom') {
      return (
        <CustomDurationInputs
          value={customDuration}
          onChange={setCustomDuration}
          labels={{
            days: t('days'),
            weeks: t('weeks'),
            months: t('months'),
          }}
        />
      );
    }

    const selectedOption = blockedOptions.find(
      (option) => option.value === selectedBlockedStatus
    );
    return (
      <span className="flex justify-center items-center flex-1 text-foreground bg-card h-12">
        {selectedOption?.label}
      </span>
    );
  };

  return (
    <div className="flex flex-col w-114.5 gap-6 bg-background rounded-xl py-6 px-4 md:p-10">
      <div className="flex justify-between items-center mb-6">
        <span className="flex items-center gap-3">
          <LockIcon className="w-6 h-6 fill-error" />
          <h2>{t('block')}</h2>
        </span>
        <CloseIcon
          className="w-6 h-6 cursor-pointer"
          onClick={() => setIsOpen(false)}
        />
      </div>

      <div className="flex gap-3 items-center">
        <FilterSelect
          key={'view'}
          value={selectedBlockedStatus}
          options={blockedOptions}
          onValueChange={setSelectedBlockedStatus}
          triggerClassName="flex flex-1 border-none rounded-sm"
        />
        {renderSelectionDetail()}
      </div>

      <Textarea
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        placeholder={t('banReasonPlaceholder')}
        className="h-30 bg-card border-text-help rounded-sm focus:border-border focus:ring-0 focus:outline-none
    focus-visible:ring-0 focus-visible:outline-none"
      />

      <div className="flex justify-between px-4 md:justify-center md:gap-3">
        <Button
          variant="secondary"
          onClick={() => setIsOpen(false)}
          className="px-6 md:w-45.25"
          disabled={isSubmitting}
        >
          {t('cancelBtn')}
        </Button>
        <Button
          variant="primary"
          onClick={handleBlockUser}
          disabled={isSubmitting}
          className="px-6 md:w-45.25"
        >
          {t('banAccount')}
        </Button>
      </div>
    </div>
  );
};
