'use client';

import { Button } from '@/components/ui/Button';
import { useRouter } from '@/i18n/navigation';
import { ChangeRoleModalControls } from '@/types/userReviewsType';
import { useLocale, useTranslations } from 'next-intl';
import React, { JSX, useState } from 'react';
import { toast } from 'react-toastify';
import { ChangeRole, CloseIcon } from '@/components/icons';
import { FilterSelect } from '@/components/ui/FilterSelect';
import Image from 'next/image';
import { getUserRoleOptions } from '@/utils/getUserRoleOptions';
import { formatDate } from '@/lib/formateDate';
import { changeUserRoleService } from '@/services/usersService';

export const ChangeRoleForm: React.FC<ChangeRoleModalControls> = ({
  user,
  setIsOpen,
}): JSX.Element => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const t = useTranslations('adminUsers');
  const router = useRouter();
  const locale = useLocale();
  const userRoleOptions = getUserRoleOptions(t);
  const [selectedUserRole, setSelectedUserRole] = useState<string>(user.role);

  const formattedDate = formatDate(user.createdAt, locale);

  const handleUserChangeRole = async (): Promise<void> => {
    if (isSubmitting) return;

    if (selectedUserRole === user.role) {
      toast.info(t('changeRoleSame'));
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await changeUserRoleService(user.id, selectedUserRole);

      if (
        !result.ok ||
        result.data?.status !== 'success' ||
        result.data?.data?.user == null
      ) {
        toast.error(t('changeRoleErr'));
        return;
      }

      toast.success(t('changeRoleSuccess'));
      setIsOpen(false);
      router.refresh();
    } catch (err) {
      console.error(err);
      toast.error(t('changeRoleErr'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-8 bg-background rounded-xl py-6 px-4 md:p-10">
      <div className="flex justify-between items-center">
        <span className="flex items-center gap-3">
          <ChangeRole className="w-6 h-6 fill-error" />
          <h2>{t('changeRole')}</h2>
        </span>
        <CloseIcon
          className="w-6 h-6 cursor-pointer"
          onClick={() => setIsOpen(false)}
        />
      </div>

      <div className="flex w-full gap-10">
        <Image
          src={user.avatar || '/account/avatar.png'}
          alt={user.name}
          height={76}
          width={76}
          className="rounded-full w-18 h-18 object-cover"
        />
        <ul className="flex flex-col gap-2">
          <li>{user.name}</li>
          <li>
            <div className="flex flex-col gap-1">
              <span>{t('registrationDate')}:</span>
              <span>{formattedDate}</span>
            </div>
          </li>
          <li className="text-admin-more">{user.email}</li>
        </ul>
      </div>

      <div className="flex h-12">
        <FilterSelect
          key={'view'}
          value={selectedUserRole}
          options={userRoleOptions}
          onValueChange={setSelectedUserRole}
          triggerClassName="flex flex-1 border-none rounded-sm"
        />
      </div>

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
          onClick={handleUserChangeRole}
          disabled={isSubmitting}
          className="px-6 md:w-45.25"
        >
          {t('changeRole')}
        </Button>
      </div>
    </div>
  );
};
