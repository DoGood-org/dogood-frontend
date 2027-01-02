'use client';
import { ModalWrapper } from '@/components/ui/ModalWrapper';
import { useEffect } from 'react';
import { useMediaQuery } from '@/hooks';
import { EditReviewFormMob } from './EditReviewFormMob';
import { EditReviewFormDesk } from './EditReviewFormDesk';
import { ModalReviewsControls } from '@/types/admin/reviews';

export const ReviewsModal: React.FC<ModalReviewsControls> = ({
  isOpen,
  setIsOpen,
  review,
}): React.JSX.Element => {
  useEffect((): (() => void) | void => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      return (): void => {
        document.body.style.overflow = '';
      };
    }
  }, [isOpen]);

  const isMobile = useMediaQuery('(max-width: 767px)');

  return (
    <ModalWrapper
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      wrapperClassName="
        upper-modal
        w-full 
        max-w-[353px] 
        md:max-w-[601px] 
        lg:max-w-[618px] 
        bg-modal
        overflow-y-auto 
        max-h-[80vh]        
      "
      backdropClassName="bg-black/50 backdrop-blur-sm modal-backdrop"
      ignoreSelectors={[
        '[role="listbox"]',
        '[role="option"]',
        '[data-radix-select-content]',
        '.select-dropdown',
        '.select-content',
        '[data-state="open"]',
        '.react-select__menu',
      ]}
    >
      {isMobile ? (
        <EditReviewFormMob review={review} setIsOpen={setIsOpen} />
      ) : (
        <EditReviewFormDesk review={review} setIsOpen={setIsOpen} />
      )}
    </ModalWrapper>
  );
};
