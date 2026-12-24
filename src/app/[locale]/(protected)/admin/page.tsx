import { Section } from '@/components/ui/Section';
import { getPrivateMetadata, LocaleProps } from '@/data/metadata';
import { Metadata } from 'next';
import { JSX } from 'react';

export async function generateMetadata({
  params,
}: LocaleProps): Promise<Metadata> {
  const { locale } = await params;

  return getPrivateMetadata({
    locale,
    namespace: 'metadata.admin',
  });
}

export default async function AdminPage(): Promise<JSX.Element> {
  return (
    <Section className="bg-admin-background min-h-[300px] rounded-lg mb-4 lg:mb-0 flex justify-center text-center w-full">
      <h1>Dashboard</h1>
    </Section>
  );
}
