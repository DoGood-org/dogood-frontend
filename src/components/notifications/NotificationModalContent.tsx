'use client';

import { useTranslations } from 'next-intl';
import { useNotificationStore } from '@/zustand/stores/notificationStore';
import { Notification } from '@/types/notificationType';
import { ModalCloseButton } from '@/components/ui/ModalCloseButton';
import { Button } from '@/components/ui/Button';
import { useRouter } from 'next/navigation';
import { updateJoinRequestStatus } from '@/services/joinRequestService';
import { JoinRequestStatus } from '@/types/joinRequest.type';
import { toast } from 'react-toastify';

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
  const router = useRouter();

  const handleDelete = (): void => {
    deleteNotification(notification.id);
    closeModal();
  };

  const handleMarkRead = (): void => {
    markAsRead(notification.id);
    closeModal();
  };

  const isJoinRequest = notification.type === 'ORG_JOIN_REQUEST_RECEIVED';
  const isTaskCompletion =
    notification.type === 'TASK_COMPLETED' ||
    notification.type === 'TASK_VALIDATED';
  const isReviewReceived = notification.type === 'REVIEW_RECEIVED';
  const isReviewOutcome =
    notification.type === 'REVIEW_APPROVED' ||
    notification.type === 'REVIEW_REJECTED';

  const handleAcceptJoinRequest = async (): Promise<void> => {
    if (!notification.joinRequestId) {
      toast.error(t('modal.errors.joinRequestMissing'));
      return;
    }

    const result = await updateJoinRequestStatus(
      notification.joinRequestId,
      JoinRequestStatus.ACCEPTED
    );

    if (!result.ok) {
      toast.error(result.errorMessage);
      return;
    }

    markAsRead(notification.id);
    closeModal();
  };

  const handleViewProfile = (): void => {
    if (notification.relatedId) {
      router.push(`/organization/${notification.relatedId}`);
      closeModal();
    }
  };

  const handleTaskAction = (): void => {
    if (notification.relatedId) {
      router.push(`/tasks/${notification.relatedId}`);
      closeModal();
    }
  };

  const handleViewReviews = (): void => {
    markAsRead(notification.id);
    closeModal();
    router.push('/reviews');
  };

  const getTitle = (): string => {
    if (isJoinRequest) return t('modal.variants.joinRequest.title');
    if (isTaskCompletion) return t('modal.variants.taskCompletion.title');
    if (isReviewReceived) return t('modal.variants.review.receivedTitle');
    if (notification.type === 'REVIEW_APPROVED') {
      return t('modal.variants.review.approvedTitle');
    }
    if (notification.type === 'REVIEW_REJECTED') {
      return t('modal.variants.review.rejectedTitle');
    }
    return notification.title;
  };

  const getBody = (): string => {
    if (isJoinRequest) {
      const orgName =
        typeof notification.metadata?.orgName === 'string'
          ? notification.metadata.orgName
          : '';

      return t('modal.variants.joinRequest.body', {
        orgName,
      });
    }

    if (isTaskCompletion) {
      const taskTitle =
        typeof notification.metadata?.taskTitle === 'string'
          ? notification.metadata.taskTitle
          : notification.title;

      return t('modal.variants.task.body', {
        taskTitle,
      });
    }

    if (isReviewReceived) {
      const reviewerName =
        typeof notification.metadata?.reviewerName === 'string'
          ? notification.metadata.reviewerName
          : t('modal.variants.review.unknownAuthor');

      return t('modal.variants.review.receivedBody', { reviewerName });
    }

    if (
      notification.type === 'REVIEW_APPROVED' ||
      notification.type === 'REVIEW_REJECTED'
    ) {
      const targetName =
        typeof notification.metadata?.targetName === 'string'
          ? notification.metadata.targetName
          : t('modal.variants.review.unknownTarget');

      return t(
        notification.type === 'REVIEW_APPROVED'
          ? 'modal.variants.review.approvedBody'
          : 'modal.variants.review.rejectedBody',
        { targetName }
      );
    }

    return notification.body;
  };

  return (
    <div className="flex flex-col items-center text-center gap-4 px-6 py-8">
      <ModalCloseButton onClick={closeModal} className="top-4 right-4" />

      <h3 className="text-foreground font-semibold text-xl leading-snug">
        {getTitle()}
      </h3>

      <p className="text-foreground/70 text-sm leading-relaxed">{getBody()}</p>

      {isJoinRequest ? (
        <div className="flex flex-col items-stretch w-full max-w-[344px] gap-3 mt-1">
          <Button variant="primary" size="sm" onClick={handleAcceptJoinRequest}>
            {t('modal.variants.joinRequest.accept')}
          </Button>
          <Button variant="secondary" size="sm" onClick={handleViewProfile}>
            {t('modal.variants.joinRequest.viewProfile')}
          </Button>
        </div>
      ) : isReviewOutcome ? (
        <div className="flex flex-col items-stretch w-full max-w-[344px] gap-3 mt-1">
          <Button variant="primary" size="sm" onClick={handleViewReviews}>
            {t('modal.variants.review.viewReviews')}
          </Button>
        </div>
      ) : (
        <div className="flex flex-col items-stretch w-full max-w-[344px] gap-3 mt-1">
          <Button variant="primary" size="sm" onClick={handleMarkRead}>
            {t('modal.actions.markAsRead')}
          </Button>
          {isTaskCompletion && (
            <Button variant="secondary" size="sm" onClick={handleTaskAction}>
              {t('modal.variants.task.feedback')}
            </Button>
          )}
        </div>
      )}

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
