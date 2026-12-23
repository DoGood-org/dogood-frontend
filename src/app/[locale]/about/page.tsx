import { AboutPage } from '@/components/aboutPage/AboutPage';
import { getPageMetadata, LocaleProps } from '@/data/metadata';
import { Metadata } from 'next';

export async function generateMetadata({
  params,
}: LocaleProps): Promise<Metadata> {
  const { locale } = await params;

  return getPageMetadata({
    locale,
    namespace: 'metadata.about',
    path: '/about',
  });
}

const AboutPageMain: React.FC = () => {
  return <AboutPage />;
};

export default AboutPageMain;
