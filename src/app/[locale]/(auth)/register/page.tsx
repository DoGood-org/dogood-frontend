import { RegisterPageContent } from '@/components/main/auth/RegisterPageContent';
import { getPageMetadata } from '@/data/metadata';
import { Metadata } from 'next';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  return getPageMetadata({
    locale,
    namespace: 'metadata.register',
    path: '/register',
    noindex: true,
  });
}

const RegisterPage: React.FC = () => {
  return <RegisterPageContent />;
};

export default RegisterPage;
