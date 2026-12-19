'use client';

import LockIcon from '@/components/icons/LockIcon';
import { Button } from '@/components/ui/Button';
import { useRouter } from '@/i18n/navigation';
import { deleteTaskService } from '@/services/taskService';
import { DeleteModalControls } from '@/types/userReviewsType';
import { useTranslations } from 'next-intl';
import React, { JSX, useState } from 'react';
import { toast } from 'react-toastify';
import { CloseIcon, InfinityIcon } from '@/components/icons';
import { getBlockedOptions } from '@/utils/getBlockedOptions';
import { FilterSelect } from '@/components/ui/FilterSelect';
import { CustomDurationValue } from '@/types/admin';
import { CustomDurationInputs } from './CustomDurationInputs';

export const BlockUserForm: React.FC<DeleteModalControls> = ({
  userId,
  isOpen,
  setIsOpen,
}): JSX.Element => {
  const [isBlocking, setIsBlocking] = useState(false);
  const t = useTranslations('adminUsers');
  const router = useRouter();
  const blockedOptions = getBlockedOptions(t);
  const [selectedBlockedStatus, setSelectedBlockedStatus] =
    useState<string>('threeDays');

  const [customDuration, setCustomDuration] = useState<CustomDurationValue>({
    days: '',
    weeks: '',
    months: '',
  });

  const handleBlockedStatusChange = (value: string): void => {
    setSelectedBlockedStatus(value);
  };

  const handleBlockUser = async (userId: string | number): Promise<void> => {
    if (isBlocking) return;
    setIsBlocking(true);

    try {
      const result = await deleteTaskService(userId);

      if (!result.ok) {
        toast.error(t('deleteErr'));
        return;
      }
      toast.success(t('deleteSuccess') ?? 'User deleted');
      setIsOpen(false);
      router.refresh();
    } catch (err) {
      console.error(err);
      toast.error(t('deleteErr'));
    } finally {
      setIsBlocking(false);
    }
  };

  const renderSelectionDetail = (): JSX.Element | null => {
    if (selectedBlockedStatus === 'permanent') {
      return <InfinityIcon className="w-6 h-6 fill-foreground" />;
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

    // Preset durations → show the translated label, not the raw value
    const selectedOption = blockedOptions.find(
      (option) => option.value === selectedBlockedStatus
    );
    return <span className="text-foreground">{selectedOption?.label}</span>;
  };

  return (
    <div className="flex flex-col gap-6 bg-card rounded-xl py-6 px-4 md:p-10">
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
      <div className="flex gap-3">
        <FilterSelect
          key={'view'}
          value={selectedBlockedStatus}
          options={blockedOptions}
          onValueChange={handleBlockedStatusChange}
          triggerClassName="w-[230px] border-foreground"
          contentClassName="w-[200px]"
        />
        {renderSelectionDetail()}
      </div>
      <div className="flex justify-between px-4 md:justify-center md:gap-3">
        <Button
          variant="secondary"
          onClick={() => setIsOpen(!isOpen)}
          className="px-6"
        >
          {t('cancelBtn')}
        </Button>
        {userId && (
          <Button
            variant="primary"
            onClick={() => handleBlockUser(userId)}
            disabled={isBlocking}
            className="px-6"
          >
            {t('block')}
          </Button>
        )}
      </div>
    </div>
  );
};
