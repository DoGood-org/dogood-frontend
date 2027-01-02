import { useTranslations } from 'next-intl';
import React, { useState } from 'react';
import { RenderUser } from './RenderUser';
import { RenderField } from './RenderField';
import { RenderRow } from './RenderRow';
import { CloseIcon } from '@/components/icons';
import { ButtonControls } from './ButtonControls';
import { FilterSelect } from '../../ui/FilterSelect';
import { format } from 'date-fns';
import { toast } from 'react-toastify';
import { changeReportStatusService } from '@/services/reportService';
import { useRouter } from '@/i18n/navigation';
import { ReportDetailsMobProps } from '@/types/admin/reports';

export const ReportDetailsMob: React.FC<ReportDetailsMobProps> = ({
  setIsOpen,
  report,
}): React.JSX.Element => {
  const t = useTranslations('adminReport');
  const router = useRouter();
  const [selectedStatus, setSelectedStatus] = useState<string>(report.status);
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const statusOptions = [
    { value: 'PENDING', label: t('pending') },
    { value: 'REVIEWED', label: t('reviewed') },
    { value: 'RESOLVED', label: t('resolved') },
  ];
  const reasonLabel = t.has(`reasons.${report.reason}`)
    ? t(`reasons.${report.reason}`)
    : report.reason;
  const dateLabel = format(new Date(report.date), 'dd MMM yyyy');

  const handleStatusChange = (value: string): void => {
    setSelectedStatus(value);
  };

  const handleReject = (): void => {
    setIsOpen(false);
  };

  const handleApprove = async (): Promise<void> => {
    if (isSaving) return;
    setIsSaving(true);

    const result = await changeReportStatusService(report.id, selectedStatus);

    setIsSaving(false);

    if (!result.ok) {
      toast.error(t('statusUpdateFailed'));
      return;
    }
    toast.success(t('statusUpdateSuccess'));
    setIsOpen(false);
    router.refresh();
  };

  return (
    <div className="flex flex-col gap-3 rounded-sm p-5 w-full">
      <RenderRow className="gap-12 items-center">
        <RenderField
          label={t('id')}
          value={<span>{report.id}</span>}
          className="truncate flex-row items-center gap-2"
          labelClassName="font-medium"
          valueClassName="min-w-0"
        />
        <CloseIcon
          className="w-6 h-6 cursor-pointer shrink-0"
          onClick={() => setIsOpen(false)}
        />
      </RenderRow>
      <RenderRow className="flex-col gap-3">
        <RenderField
          label={t('reportedUser')}
          value={<RenderUser user={report.reportedUser} />}
        />
        <RenderField
          label={t('reportedBy')}
          value={<RenderUser user={report.reportedBy} />}
        />
      </RenderRow>
      <div className="border-t border-text-gray w-full"></div>
      <RenderRow className="flex justify-between">
        <RenderField
          label={t('reason')}
          value={
            <span className="truncate block " title={reasonLabel}>
              {reasonLabel}
            </span>
          }
          className="flex-2"
        />
        <RenderField
          label={t('date')}
          value={<span className="whitespace-nowrap">{dateLabel}</span>}
          className="flex-1"
        />
      </RenderRow>
      <div className="border-t border-text-gray w-full"></div>
      <RenderField
        label={t('status')}
        labelClassName="mb-2"
        value={
          <FilterSelect
            value={selectedStatus}
            onValueChange={handleStatusChange}
            options={statusOptions}
            placeholder={t('selectStatus') || 'Select status'}
            triggerClassName="bg-transparent mb-4 border-foreground"
          />
        }
      />
      <ButtonControls
        onReject={handleReject}
        onApprove={handleApprove}
        buttonClassName="w-[131px]"
      />
    </div>
  );
};
