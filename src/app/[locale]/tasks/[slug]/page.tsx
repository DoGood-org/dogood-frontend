import type { JSX } from 'react/jsx-runtime';
import type { Tlocale } from '@/types/locale';
import { Metadata } from 'next';
import { TaskContent } from '@/components/tasks/taskPage/TaskContent';
import { StripeProviderLazy } from '@/components/providers/StripeProviderLazy';
import { fetchTaskById } from '@/facades/taskFacade';
import { getPageMetadata } from '@/data/metadata';
interface Props {
  params: Promise<{ slug: string; locale: Tlocale }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;

  const task = await fetchTaskById(slug);

  return getPageMetadata({
    locale,
    namespace: 'metadata.userProfile',
    path: `/tasks/${slug}`,
    values: {
      name: task.title,
    },
  });
}

export default async function IdTaskItemPage({
  params,
}: Props): Promise<JSX.Element> {
  const { slug } = await params;

  // const newsLastItems = await fetchLastNews(locale);

  return (
    <StripeProviderLazy>
      <div className="flex flex-col items-center justify-center min-h-screen p-4">
        <TaskContent slug={slug} />
        {/* новини прибрано до запуску MVP */}
        {/* <TaskContent slug={slug} newsItems={newsLastItems} /> */}
      </div>
    </StripeProviderLazy>
  );
}
