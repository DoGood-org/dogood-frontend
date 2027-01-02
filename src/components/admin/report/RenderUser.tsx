import Image from 'next/image';
import React, { JSX } from 'react';
import Link from 'next/link';
import { RenderUserProps } from '@/types/admin/filters';

export const RenderUser = ({
  user,
  className = '',
  imgClassName = '',
  isRenderNameOnly = true,
}: RenderUserProps): JSX.Element => (
  <div className={`flex items-center gap-2 min-w-0 ${className}`}>
    <Image
      src={user.avatar || '/account/avatar.png'}
      alt={user.name}
      className={`rounded-full shrink-0 w-4.5 h-4.5 ${imgClassName}`}
      width={40}
      height={40}
    />

    {isRenderNameOnly && (
      <Link
        href={`/profile/${user.id}`}
        className="block hover:text-btn-hover focus:text-btn-hover active:text-btn-active"
      >
        {user.name}
      </Link>
    )}
  </div>
);
