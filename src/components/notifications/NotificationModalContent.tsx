'use client';

import { useTranslations } from 'next-intl';
import { useNotificationStore } from '@/zustand/stores/notificationStore';
import { Notification } from '@/types/notificationType';
import { ModalCloseButton } from '@/components/ui/ModalCloseButton';
import { Button } from '@/components/ui/Button';

interface NotificationModalContentProps {
  notification: Notification;
  markAsRead: (id: string) => void;
  deleteNotification: (id: string) => void;
}

export const NotificationModalContent: React.FC<
  NotificationModalContentProps
> = ({ notification, markAsRead, deleteNotification }) => {
  const t = useTranslations('notifications');
  const { closeModal } = useNotificationStore();

  const handleDelete = (): void => {
    deleteNotification(notification.id);
    closeModal();
  };

  const handleMarkRead = (): void => {
    markAsRead(notification.id);
    closeModal();
  };

  return (
    <div className="flex flex-col items-center text-center gap-4 px-6 py-8">
      <ModalCloseButton onClick={closeModal} className="top-4 right-4" />

      <h3 className="text-foreground font-semibold text-xl leading-snug">
        {notification.title}
      </h3>

      <p className="text-foreground/70 text-sm leading-relaxed">
        {notification.body}
      </p>

      <div className="flex items-center justify-center gap-3 flex-wrap mt-1">
        <Button variant="primary" size="sm" onClick={handleMarkRead}>
          {t('modal.actions.markAsRead')}
        </Button>
      </div>

      <Button
        onClick={handleDelete}
        variant="ghost"
        className="h-auto p-0 text-sm text-foreground/40 hover:text-foreground mt-1"
      >
        {t('modal.delete')}
      </Button>
    </div>
  );
};
