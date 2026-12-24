export type NotificationType =
  | 'ORG_JOIN_REQUEST_RECEIVED'
  | 'ORG_JOIN_REQUEST_ACCEPTED'
  | 'ORG_JOIN_REQUEST_REJECTED'
  | 'ORG_MEMBER_REMOVED'
  | 'ORG_ROLE_UPDATED'
  | 'ORG_NEW_MODERATOR'
  | 'TASK_VALIDATED'
  | 'TASK_REJECTED'
  | 'TASK_STARTING_SOON'
  | 'TASK_COMPLETED'
  | 'TASK_CLOSED'
  | 'REVIEW_RECEIVED'
  | 'REVIEW_APPROVED'
  | 'REVIEW_REJECTED'
  | 'CHAT_MESSAGE_RECEIVED'
  | 'SERVICE_MESSAGE_RECEIVED';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  isRead: boolean;
  createdAt: string;
  relatedId?: string | null;
  entityType?: string | null;
  metadata?: Record<string, unknown> | null;
  joinRequestId?: string | null;
}
