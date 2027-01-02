'use client';

import { Button } from '@/components/ui/Button';
import { deleteReviewService } from '@/services/reviewsService';
import { DeleteModalControls } from '@/types/userReviewsType';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import React, { JSX, useState } from 'react';
import { toast } from 'react-toastify';

export const DeleteReviewForm: React.FC<DeleteModalControls> = ({
  revId,
  isOpen,
  setIsOpen,
}): JSX.Element => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const t = useTranslations('adminReviews');
  const router = useRouter();

  const handleDelRev = async (id: string): Promise<void> => {
    if (isDeleting) return;
    setIsDeleting(true);
    setError(null);

    const result = await deleteReviewService(id);

    setIsDeleting(false);

    if (!result.ok) {
      toast.error(t('errorDelReview'));
      return;
    }

    toast.success(t('successDelReview'));
    setIsOpen(false);
    router.refresh();
  };

  return (
    <div className="bg-card rounded-xl py-6">
      <div className="px-6">
        <h2 className="text-h2-m mb-3">{t('titleDelModal')}</h2>
        <p className="mb-6">{t('descrDelModal')}</p>
        {error && (
          <p role="alert" className="text-sm text-red-500 mb-4">
            {error}
          </p>
        )}
      </div>
      <div className="flex justify-between px-4 md:justify-center md:gap-3">
        <Button
          variant="secondary"
          onClick={() => setIsOpen(!isOpen)}
          className="px-6"
          disabled={isDeleting}
        >
          {t('cancelBtn')}
        </Button>
        {revId && (
          <Button
            variant="primary"
            onClick={() => handleDelRev(revId)}
            disabled={isDeleting}
            className="px-6"
          >
            {isDeleting ? '…' : t('deleteBtn')}
          </Button>
        )}
      </div>
    </div>
  );
};
