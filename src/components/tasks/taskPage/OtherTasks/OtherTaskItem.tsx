'use client';

import { IExtendedITaskProps } from '@/types/tasks.type';
import { Link } from '@/i18n/navigation';
import { TaskActionButtons } from '@/components/tasks/taskPage/ButtonGroup/TaskActionButtons';
import { TaskCategoryList } from '@/components/tasks/createTaskPage/TaskCategoryList/TaskCategoryList';
import { useDistanceStr } from '@/hooks/useDistanceStr';
import { authStore } from '@/zustand/stores/authStore';
import { isTaskHost } from '@/utils/isTaskHost';

export const OtherTaskItem: React.FC<IExtendedITaskProps> = ({
  id,
  title,
  description,
  category,
  location,
  isHost,
  host,
  status,
}) => {
  const distanceStr = useDistanceStr(location);
  const currentUserId = authStore((s) => s.user?.id);

  return (
    <div className="border p-4 rounded-lg bg-card flex flex-col min-h-[270px]">
      <div className="relative min-h-[100px]">
        <div className="h-[44px] overflow-hidden mb-2">
          <Link href={`/tasks/${id}`}>
            <h3
              className="text-[20px] leading-[20px] tracking-[0]
              underline decoration-1 line-clamp-2 break-words
              decoration-black/40 hover:decoration-black
              dark:decoration-white/50 dark:hover:decoration-white
              transition-colors duration-300"
            >
              {title}
            </h3>
          </Link>
        </div>
        <p className="text-base tracking-[0] line-clamp-2 break-words">
          {description}
        </p>
      </div>

      <div className="mt-auto">
        <div className="flex justify-between items-center">
          <TaskCategoryList categories={category} />
          <div className="flex-shrink-0">
            <span className="text-sm font-semibold text-text-gray whitespace-nowrap">
              {distanceStr}
            </span>
          </div>
        </div>
      </div>

      <div className="flex justify-between mt-auto">
        <TaskActionButtons
          taskId={id}
          category={category}
          isHost={isHost ?? isTaskHost(host, currentUserId)}
          taskStatus={status}
        />
      </div>
    </div>
  );
};
