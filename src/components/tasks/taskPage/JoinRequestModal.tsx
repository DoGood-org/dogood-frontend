'use client';

import { Button } from '@/components/ui/Button';
import { ModalCloseButton } from '@/components/ui/ModalCloseButton';
import { ModalWrapper } from '@/components/ui/ModalWrapper';
import { JSX } from 'react';

interface JoinRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const JoinRequestModal = ({
  isOpen,
  onClose,
}: JoinRequestModalProps): JSX.Element => {
  return (
    <ModalWrapper
      isOpen={isOpen}
      onClose={onClose}
      wrapperClassName="upper-modal max-w-[360px] flex flex-col items-center gap-4 px-6 pt-10 pb-6 text-center"
      backdropClassName="bg-black/50 backdrop-blur-sm z-[60]"
    >
      <ModalCloseButton onClick={onClose} className="top-3 right-3" />
      <Button
        variant="primary"
        size="lg"
        onClick={onClose}
        className="w-full text-white"
      >
        OK, got it
      </Button>
    </ModalWrapper>
  );
};
