'use client';

import { ModalWrapper } from '@/components/ui/ModalWrapper';
import React, { JSX, ReactNode } from 'react';

interface TaskActionModalProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  children: ReactNode;
  className?: string;
}

export const ActionModal: React.FC<TaskActionModalProps> = ({
  isOpen,
  setIsOpen,
  children,
  className,
}): JSX.Element => {
  return (
    <ModalWrapper
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      wrapperClassName={`w-full max-w-[353px]  md:max-w-[648px] lg:max-w-[679px] lg:translate-x-16 bg-card ${className}`}
      ignoreSelectors={[
        '[data-radix-popper-content-wrapper]',
        '[data-ignore-click-outside="true"]',
      ]}
    >
      {children}
    </ModalWrapper>
  );
};
