import { IReportDetailsMob } from '@/types/reportType';
import { useTranslations } from 'next-intl';
import React, { useState } from 'react';
import { RenderUser } from './RenderUser';
import { RenderField } from './RenderField';
import { RenderRow } from './RenderRow';
import { CloseIcon } from '@/components/icons';
import { ButtonControls } from './ButtonControls';
import { getStatusReportOptions } from '@/utils/getStatusReportOptions';
import { FilterSelect } from '@/components/ui/FilterSelect';

export const ReportDetailsDesk: React.FC<IReportDetailsMob> = ({
  setIsOpen,
  report,
}): React.JSX.Element => {
  const t = useTranslations('adminReport');
  const [selectedStatus, setSelectedStatus] = useState<string>(report.status);

  const statusOptions = getStatusReportOptions(t);
  const handleStatusChange = (value: string): void => {
    setSelectedStatus(value);
  };

  const handleReject = (): void => {
    //TODO: Add Reject Logic
    console.log('Rejected report:', report.id);
  };

  const handleApprove = (): void => {
    //TODO: Add Approve Logic
    console.log('Approved report:', report.id);
  };

  return (
    <div className="flex flex-col gap-3 rounded-sm md:p-10 lg:p-12 pb-20 w-full">
      <RenderRow className="justify-between items-center mb-7">
        <RenderField
          label={t('id')}
          value={<span>{report.id}</span>}
          className="flex-row items-center gap-2"
          labelClassName="font-medium"
          valueClassName="min-w-0"
        />
        <CloseIcon
          className="w-6 h-6 cursor-pointer flex-shrink-0"
          onClick={() => setIsOpen(false)}
        />
      </RenderRow>
      <RenderRow className="flex justify-between">
        <RenderField
          label={t('reason')}
          value={
            <span className="truncate block " title={report.reason}>
              {report.reason}
            </span>
          }
          className="flex-5"
        />
        <RenderField
          label={t('date')}
          value={<span className="whitespace-nowrap">{report.date}</span>}
          className="flex-1"
        />
      </RenderRow>
      <div className="flex gap-7 justify-between">
        <div className="border border-text-gray w-[233px] p-[20px]">
          <RenderRow className="flex-col gap-10">
            <RenderField
              label={t('reportedUser')}
              value={<RenderUser user={report.reportedUser} />}
            />
            <RenderField
              label={t('reportedBy')}
              value={<RenderUser user={report.reportedBy} />}
            />
          </RenderRow>
        </div>
        <div className="border border-text-gray w-[260px] p-[10px]">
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
          <ButtonControls onReject={handleReject} onApprove={handleApprove} />
        </div>
      </div>
    </div>
  );
};
