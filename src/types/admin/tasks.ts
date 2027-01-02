import { TaskStatus } from '../tasks.type';
import type {
  IDeleteResponse,
  IPaginatedResponse,
  IPagination,
  IEntityRef,
} from './shared';

export type TaskCategoryEnum =
  | 'NATURE'
  | 'ANIMAL'
  | 'FOOD'
  | 'MEDICINE'
  | 'DONATION';

export interface IAdminTask {
  id: string;
  image: string | null;
  title: string;
  location: {
    name: string;
    country: string;
    region: string;
    city: string;
  };
  organizedBy: IEntityRef & {
    type: 'USER' | 'ORGANIZATION';
  };
  status: TaskStatus;
  categories: TaskCategoryEnum[];
}

export interface TasksQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  status?: string;
}

export type TasksPageProps = {
  searchParams: TasksQueryParams;
};

export type IGetAllTasksAdminResponse = IPaginatedResponse<{
  tasks: IAdminTask[];
}>;

export type IDeleteTaskResponse = IDeleteResponse;

export interface TasksListProps {
  tasks: IAdminTask[];
  page: number;
  pagination: IPagination | null;
  itemsPerSlide?: number;
}

export interface CategoryIconsProps {
  categories?: readonly (string | null | undefined)[] | null;
  sizeClassName?: string;
  iconClassName?: string;
  className?: string;
}
