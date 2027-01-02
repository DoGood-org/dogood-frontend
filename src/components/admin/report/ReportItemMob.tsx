import React, { JSX, useState } from 'react';
import { RenderUser } from './RenderUser';
import { useTranslations } from 'next-intl';
import { ReportModal } from './ReportModal';
import { RenderField } from './RenderField';
import { RenderRow } from './RenderRow';
import { IReportItem } from '@/types/admin/reports';
import { getStatusLabel } from '@/utils/statusLabels';
import { getStatusStyles } from '@/utils/getStatusStyle';

export const ReportItemMob = ({
  report,
}: {
  report: IReportItem;
}): JSX.Element => {
  const t = useTranslations('adminReport');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const statusStyles = getStatusStyles(report.status);
  const statusLabel = getStatusLabel(report.status, t);

  return (
    <div className="bg-modal flex flex-col gap-3 mb-2 rounded-sm py-2.5 px-4.5 w-full hover:shadow-admin hover:border-[#00BC7D1A] focus:shadow-admin focus:border-[#00BC7D1A] cursor-pointer">
      <div onClick={() => setIsModalOpen(!isModalOpen)}>
        <RenderRow className="justify-between items-center">
          <RenderField
            label={t('id')}
            value={<span>{report.id}</span>}
            className="truncate flex-row items-center gap-2"
            labelClassName="font-medium"
            valueClassName="min-w-0"
          />
          <RenderField
            className="items-end"
            value={
              <button
                className={statusStyles.className}
                style={statusStyles.style}
              >
                {statusLabel}
              </button>
            }
          />
        </RenderRow>

        <RenderRow className="gap-3">
          <div className="border border-text-gray w-px h-10.75" />
          <RenderField
            label={t('reportedUser')}
            value={<RenderUser user={report.reportedUser} />}
          />
        </RenderRow>
      </div>

      {isModalOpen && (
        <ReportModal
          isOpen={isModalOpen}
          setIsOpen={setIsModalOpen}
          report={report}
        />
      )}
    </div>
  );
};
