'use client';

import { Button } from '@/components/ui/Button';
import { ModalCloseButton } from '@/components/ui/ModalCloseButton';
import { ModalWrapper } from '@/components/ui/ModalWrapper';
import Image from 'next/image';
import joinMascot from '@/assets/images/task/join-mascot.png';
import { JSX } from 'react';
import { useTranslations } from 'next-intl';

interface JoinRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const JoinRequestModal = ({
  isOpen,
  onClose,
}: JoinRequestModalProps): JSX.Element => {
  const t = useTranslations('tasks.joinRequestModal');

  return (
    <ModalWrapper
      isOpen={isOpen}
      onClose={onClose}
      wrapperClassName="upper-modal max-w-[355px] flex flex-col items-center px-8 py-10 text-center bg-background dark:bg-background md:max-w-[614px] px-15 py-12 "
      backdropClassName="bg-black/50 backdrop-blur-sm z-[60]"
    >
      <ModalCloseButton onClick={onClose} className="top-3 right-3" />
      <h2 className="mb-1 text-base md:text-h2-m">{t('message')}</h2>
      <div className="flex justify-center relative w-[190px] pt-[122px]">
        <Image
          src={joinMascot}
          alt="join mascot"
          width={185}
          height={139}
          className="absolute top-0 left-1/2 -translate-x-1/2 z-10"
        />

        <Button
          variant="primary"
          size="lg"
          onClick={onClose}
          className="relative w-[252px]"
        >
          {t('buttons.ok')}
        </Button>
      </div>
    </ModalWrapper>
  );
};
