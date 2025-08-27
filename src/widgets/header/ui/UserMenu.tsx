'use client';

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/shared/ui/dropdown-menu';
import { MdOutlinePersonOutline } from 'react-icons/md';
import { RiLogoutCircleLine } from 'react-icons/ri';
import { IoIosMenu } from 'react-icons/io';
import { useTranslations } from 'next-intl';

interface UserMenuProps {
  onOpenMyPage: () => void;
  onLogout: () => void;
}

const UserMenu = ({ onOpenMyPage, onLogout }: UserMenuProps) => {
  const t = useTranslations('header');

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex cursor-pointer items-center gap-2 rounded-md p-2 transition-colors hover:bg-gray-100 focus:outline-none">
          <IoIosMenu className="text-xl" />
          <span className="hidden sm:inline">{t('account')}</span>
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem onClick={onOpenMyPage} className="cursor-pointer hover:bg-gray-100">
          <MdOutlinePersonOutline className="mr-2 h-4 w-4" />
          <span>{t('mypage')}</span>
        </DropdownMenuItem>

        <DropdownMenuItem onClick={onLogout} className="cursor-pointer text-red-600 hover:bg-gray-100">
          <RiLogoutCircleLine className="mr-2 h-4 w-4" />
          <span>{t('logout')}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserMenu;
