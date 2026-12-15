import { TaskHost } from '@/types/tasks.type';

export const isTaskHost = (
  host: TaskHost | undefined,
  currentUserId: string | undefined,
  managedOrganizationIds: string[] = []
): boolean => {
  if (!host || !currentUserId) return false;

  if (host.type === 'USER') return host.user.id === currentUserId;

  return managedOrganizationIds.includes(String(host.organization.id));
};
