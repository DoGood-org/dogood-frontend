import { Button } from '@/components/ui/Button';
import { ButtonControlsProps } from '@/types/admin/filters';
import { useTranslations } from 'next-intl';
import React from 'react';

export const ButtonControls: React.FC<ButtonControlsProps> = ({
  onReject,
  onApprove,
  className = 'flex justify-between',
  buttonClassName = 'w-[112px]',
  rejectLabel,
  approveLabel,
  disabled = false,
  variant = 'primary',
}) => {
  const t = useTranslations('adminReport');

  return (
    <div className={className}>
      <Button
        variant="secondary"
        className={buttonClassName}
        onClick={onReject}
      >
        {rejectLabel || t('rejected')}
      </Button>
      <Button
        variant={variant}
        className={buttonClassName}
        onClick={onApprove}
        disabled={disabled}
      >
        {approveLabel || t('approved')}
      </Button>
    </div>
  );
};
