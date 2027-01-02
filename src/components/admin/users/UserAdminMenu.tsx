'use client';

import { JSX, useState } from 'react';
import { useTranslations } from 'next-intl';
import { MoreMenu } from '@/components/ui/MoreMenu';
import type { MoreMenuItem } from '@/components/ui/MoreMenu';
import {
  TrashBinChat,
  ChevronDown,
  View,
  StarOrg,
  Notebook,
  UserList,
  LockIcon,
  ChangeRole,
  UnlockIcon,
} from '@/components/icons';
import { MenuAction } from '@/components/ui/MenuAction';
import { useAuth, useMediaQuery } from '@/hooks';
import { cn } from '@/lib/utils';
import { DeleteUserForm } from './DeleteUserForm';
import { BlockUserForm } from './BlockUserForm';
import { ActionModal } from '@/components/ui/ActionModal';
import { IAdminUser } from '@/types/admin/users';
import { ActionConfig } from '@/types/admin/filters';
import { Link, useRouter } from '@/i18n/navigation';
import { ChangeRoleForm } from './ChangeRoleForm';
import { unbanUserService } from '@/services/usersService';
import { toast } from 'react-toastify';

export const UserAdminMenu = ({ user }: { user: IAdminUser }): JSX.Element => {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isBlockModalOpen, setIsBlockModalOpen] = useState(false);
  const [isViewExpanded, setIsViewExpanded] = useState(false);
  const [isChangeRoleModalOpen, setIsChangeRoleModalOpen] = useState(false);
  const [isUnbanning, setIsUnbanning] = useState(false);

  const t = useTranslations('adminUsers');
  const isMobile = useMediaQuery('(max-width: 767px)');
  const { user: currentUser } = useAuth();
  const isAdmin = currentUser?.siteRole === 'ADMIN';
  const router = useRouter();

  const isBanned = user.status === 'BANNED';

  const blockAction: ActionConfig = {
    id: 'block',
    icon: LockIcon,
    label: t('banAccount'),
    action: (): void => {
      setIsBlockModalOpen(true);
    },
  };

  const unbanAction: ActionConfig = {
    id: 'unban',
    icon: UnlockIcon,
    label: t('unbanAccount'),
    action: (): void => {
      void handleUnban();
    },
  };

  const deleteAction: ActionConfig = {
    id: 'delete',
    icon: TrashBinChat,
    label: t('deleteAccount'),
    action: (): void => {
      setIsDeleteModalOpen(true);
    },
  };

  const changeRoleAction: ActionConfig = {
    id: 'change',
    icon: ChangeRole,
    label: t('changeRole'),
    action: (): void => {
      setIsChangeRoleModalOpen(true);
    },
  };

  const handleUnban = async (): Promise<void> => {
    if (isUnbanning) return;
    setIsUnbanning(true);
    try {
      const result = await unbanUserService(user.id);

      if (!result.ok || result.data?.status !== 'success') {
        toast.error(t('unbanErr'));
        return;
      }

      toast.success(t('unbanSuccess'));
      router.refresh();
    } catch (err) {
      console.error(err);
      toast.error(t('unbanErr'));
    } finally {
      setIsUnbanning(false);
    }
  };

  const adminOnlyItems: MoreMenuItem[] = isAdmin
    ? [
        {
          id: changeRoleAction.id,
          content: (close: () => void): JSX.Element => (
            <MenuAction
              icon={changeRoleAction.icon}
              label={changeRoleAction.label}
              onClick={() => {
                close();
                changeRoleAction.action?.();
              }}
            />
          ),
        },
      ]
    : [];

  // Block OR Unblock depending on the user's status
  const blockOrUnblockItem: MoreMenuItem = isBanned
    ? {
        id: unbanAction.id,
        content: (close: () => void): JSX.Element => (
          <MenuAction
            icon={unbanAction.icon}
            label={unbanAction.label}
            onClick={() => {
              close();
              unbanAction.action?.();
            }}
          />
        ),
      }
    : {
        id: blockAction.id,
        content: (close: () => void): JSX.Element => (
          <MenuAction
            icon={blockAction.icon}
            label={blockAction.label}
            onClick={() => {
              close();
              blockAction.action?.();
            }}
          />
        ),
      };

  const items: MoreMenuItem[] = [
    // 1. Expandable "View account" item
    {
      id: 'view-account',
      content: (close: () => void): JSX.Element => (
        <div className="flex flex-col w-full py-3">
          <div
            className={cn(
              'flex items-center justify-between w-full gap-3',
              isViewExpanded ? 'text-white' : 'text-current'
            )}
          >
            <Link
              href={`/profile/${user.id}`}
              onClick={close}
              className="flex items-center gap-3 flex-1 min-w-0"
            >
              <View className="shrink-0 size-5" />
              <span className="truncate">{t('viewAccount')}</span>
            </Link>

            <button
              type="button"
              aria-label={t('viewAccount')}
              aria-expanded={isViewExpanded}
              onClick={() => setIsViewExpanded((prev) => !prev)}
              className="flex items-center justify-center shrink-0"
            >
              <ChevronDown
                className={cn(
                  'stroke-current size-4 transition-transform duration-500',
                  isViewExpanded && 'rotate-180 stroke-btn'
                )}
              />
            </button>
          </div>

          {isViewExpanded && (
            <div className="flex flex-col pl-8 mt-2 gap-3">
              <MenuAction
                icon={StarOrg}
                label={t('reviews')}
                href={`/admin/users/${user.id}/reviews`}
                onClick={close}
              />
              <MenuAction
                icon={UserList}
                label={t('tasksList')}
                href={`/admin/users/${user.id}/tasks`}
                onClick={close}
              />
              <MenuAction
                icon={Notebook}
                label={t('reportsList')}
                href={`/admin/users/${user.id}/reports`}
                onClick={close}
              />
            </div>
          )}
        </div>
      ),
    },

    // 2. Change Role — ADMIN only
    ...adminOnlyItems,

    // 3. Block / Unblock depending on status
    blockOrUnblockItem,

    // 4. Divider (under Block/Unblock)
    {
      id: 'divider',
      content: (): JSX.Element => (
        <div className="flex w-40 h-px bg-[#CFCFCF] mx-auto" />
      ),
    },

    // 5. Delete Action
    {
      id: deleteAction.id,
      content: (close: () => void): JSX.Element => (
        <MenuAction
          icon={deleteAction.icon}
          label={deleteAction.label}
          onClick={() => {
            close();
            deleteAction.action?.();
          }}
        />
      ),
    },
  ];

  return (
    <div className="rotate-90">
      <MoreMenu
        items={items}
        side={isMobile ? 'bottom' : 'left'}
        align={isMobile ? 'end' : 'start'}
        menuWrapperClassName="
          translate-y-2
          md:translate-y-3
          md:-translate-x-[14px]
          p-[18px]
          min-w-[200px]
        "
        menuListClassName="gap-1"
      />

      <ActionModal isOpen={isDeleteModalOpen} setIsOpen={setIsDeleteModalOpen}>
        <DeleteUserForm
          userId={user.id}
          isOpen={isDeleteModalOpen}
          setIsOpen={setIsDeleteModalOpen}
        />
      </ActionModal>

      <ActionModal
        isOpen={isBlockModalOpen}
        setIsOpen={setIsBlockModalOpen}
        className="w-79.75 md:w-114.5"
      >
        <BlockUserForm
          userId={user.id}
          isOpen={isBlockModalOpen}
          setIsOpen={setIsBlockModalOpen}
        />
      </ActionModal>

      <ActionModal
        isOpen={isChangeRoleModalOpen}
        setIsOpen={setIsChangeRoleModalOpen}
        className="w-79.75 md:w-114.5"
      >
        <ChangeRoleForm user={user} setIsOpen={setIsChangeRoleModalOpen} />
      </ActionModal>
    </div>
  );
};
