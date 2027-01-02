import { DeleteModalControls } from '@/types/userReviewsType';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import React, { JSX, useState } from 'react';
import { toast } from 'react-toastify';
import { Button } from '@/components/ui/Button';
import { deleteUserService } from '@/services/usersService';

export const DeleteUserForm: React.FC<DeleteModalControls> = ({
  userId,
  isOpen,
  setIsOpen,
}): JSX.Element => {
  const [isDeleting, setIsDeleting] = useState(false);
  const t = useTranslations('adminUsers');
  const router = useRouter();
  const handleDelRev = async (userId: string | number): Promise<void> => {
    if (isDeleting) return;
    setIsDeleting(true);

    try {
      const result = await deleteUserService(userId);

      if (!result.ok) {
        toast.error(t('deleteErr'));
        return;
      }
      toast.success(t('deleteSuccess') ?? 'User deleted');
      setIsOpen(false);
      router.refresh();
    } catch (err) {
      console.error(err);
      toast.error(t('deleteErr'));
    } finally {
      setIsDeleting(false);
    }
  };
  return (
    <div className="bg-card rounded-xl py-6">
      <div className="px-6">
        <h2 className="text-h2-m mb-3">{t('titleDelModal')}</h2>
        <p className="mb-6">{t('descrDelModal')}</p>
      </div>
      <div className="flex justify-between px-4 md:justify-center md:gap-3">
        <Button
          variant="secondary"
          onClick={() => setIsOpen(!isOpen)}
          className="px-6"
        >
          {t('cancelBtn')}
        </Button>
        {userId && (
          <Button
            variant="primary"
            onClick={() => handleDelRev(userId)}
            disabled={isDeleting}
            className="px-6"
          >
            {t('delete')}
          </Button>
        )}
      </div>
    </div>
  );
};
