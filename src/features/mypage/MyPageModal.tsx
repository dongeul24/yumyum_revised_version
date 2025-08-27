'use client';
import { useState } from 'react';
import { IoMdClose } from 'react-icons/io';
import { CiEdit } from 'react-icons/ci';
import { FaCheck } from 'react-icons/fa6';
import { FaUser, FaSignOutAlt, FaTrash, FaShieldAlt } from 'react-icons/fa';
import Swal from 'sweetalert2';
import useAuthStore from '@/store/authStore';
import { handleLogout, handleNicknameRename } from '@/app/[locale]/signin/actions';
import { Button } from '@/shared/ui/button';

interface MyPageModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const MyPageModal: React.FC<MyPageModalProps> = ({ isOpen, onClose }) => {
  const { user, logOut, setUser } = useAuthStore();
  const [newNickname, setNewNickname] = useState<string>('');
  const [isEditingNickname, setIsEditingNickname] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'danger'>('profile');

  if (!isOpen || !user) return null;

  // 닉네임 변경
  const handleNicknameChange = async () => {
    if (!newNickname.trim()) {
      Swal.fire({
        icon: 'error',
        title: '닉네임 변경 실패',
        text: '닉네임을 입력해주세요.',
      });
      return;
    }

    await handleNicknameRename({ id: user.id }, newNickname);

    setUser({
      ...user,
      nickname: newNickname,
    });

    Swal.fire({
      icon: 'success',
      title: '닉네임 변경 성공',
      text: '닉네임이 변경되었습니다.',
    });

    setIsEditingNickname(false);
  };

  // 로그아웃
  const handleLogoutClick = async () => {
    const result = await Swal.fire({
      icon: 'question',
      title: '로그아웃',
      text: '정말로 로그아웃 하시겠습니까?',
      showCancelButton: true,
      confirmButtonColor: '#7EB369',
      confirmButtonText: '로그아웃',
      cancelButtonText: '취소',
    });

    if (result.isConfirmed) {
      logOut();
      await handleLogout();
      localStorage.clear();
      window.location.href = '/';
      onClose();
    }
  };

  // 회원 탈퇴
  const handleDeleteAccount = async () => {
    if (!user?.id) return;

    const result = await Swal.fire({
      icon: 'warning',
      title: '정말로 탈퇴하시겠습니까?',
      text: '이 작업은 되돌릴 수 없습니다. 모든 데이터가 영구적으로 삭제됩니다.',
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      confirmButtonText: '탈퇴',
      cancelButtonText: '취소',
      input: 'text',
      inputLabel: '탈퇴를 원한다면 "탈퇴"를 입력하세요',
      inputPlaceholder: '탈퇴',
      inputValidator: (value) => {
        if (value !== '탈퇴') {
          return '정확히 "탈퇴"를 입력해주세요';
        }
      },
    });

    if (!result.isConfirmed) return;

    try {
      const response = await fetch('/api/delete-user', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userId: user.id }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        Swal.fire({
          icon: 'error',
          title: '회원탈퇴 실패',
          text: errorData.error,
        });
        return;
      }

      const responseData = await response.json();
      Swal.fire({
        icon: 'success',
        title: '회원 탈퇴',
        text: responseData.message,
      });

      logOut();
      await handleLogout();
      localStorage.clear();
      window.location.href = '/';
      onClose();
    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: 'error',
        title: '회원 탈퇴 실패',
        text: '오류가 발생했습니다.',
      });
    }
  };

  const renderProfileTab = () => (
    <div className="space-y-6">
      {/* 프로필 헤더 */}
      <div className="text-center">
        <p className="text-xl font-bold text-gray-800">프로필 정보</p>
      </div>

      {/* 닉네임 섹션 */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-gray-600">닉네임</label>
        <div className="flex items-center gap-3">
          {isEditingNickname ? (
            <>
              <input
                type="text"
                value={newNickname}
                onChange={(e) => setNewNickname(e.target.value)}
                className="focus:border-primary focus:ring-primary/20 flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:outline-none"
                placeholder="새 닉네임을 입력하세요"
                autoFocus
              />
              <Button onClick={handleNicknameChange} size="sm" className="cursor-pointer px-3">
                <FaCheck className="mr-1" />
                저장
              </Button>
            </>
          ) : (
            <>
              <div className="flex-1 rounded-lg bg-gray-50 px-4 py-2 text-gray-800">
                {user.nickname === '' ? '사용자님' : user.nickname}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setNewNickname(user.nickname);
                  setIsEditingNickname(true);
                }}
                className="cursor-pointer px-3"
              >
                <CiEdit className="mr-1" />
                수정
              </Button>
            </>
          )}
        </div>
      </div>

      {/* 이메일 섹션 */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-gray-600">이메일</label>
        <div className="rounded-lg bg-gray-50 px-4 py-2 text-gray-600">{user.email}</div>
      </div>
    </div>
  );

  const renderDangerTab = () => (
    <div className="space-y-6">
      <div className="mb-6 text-center">
        <FaTrash className="mx-auto mb-2 text-3xl text-red-500" />
        <h2 className="text-xl font-bold text-gray-800">위험한 작업</h2>
        <p className="text-sm text-gray-500">이 작업들은 되돌릴 수 없습니다</p>
      </div>

      <div className="space-y-4">
        <div className="rounded-lg border border-red-200 bg-red-50 p-4">
          <div className="mb-3 flex items-center gap-3">
            <FaSignOutAlt className="text-lg text-red-500" />
            <h3 className="font-medium text-red-800">로그아웃</h3>
          </div>
          <p className="mb-3 text-sm text-red-600">현재 계정에서 로그아웃합니다.</p>
          <Button
            variant="outline"
            onClick={handleLogoutClick}
            className="cursor-pointer border-red-300 text-red-600 hover:bg-red-100"
          >
            로그아웃
          </Button>
        </div>

        <div className="rounded-lg border border-red-300 bg-red-50 p-4">
          <div className="mb-3 flex items-center gap-3">
            <FaTrash className="text-lg text-red-600" />
            <h3 className="font-medium text-red-800">회원 탈퇴</h3>
          </div>
          <p className="mb-3 text-sm text-red-600">
            계정과 모든 데이터를 영구적으로 삭제합니다. 이 작업은 되돌릴 수 없습니다.
          </p>
          <Button
            variant="destructive"
            onClick={handleDeleteAccount}
            className="cursor-pointer bg-red-600 hover:bg-red-700"
          >
            회원 탈퇴
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="relative w-[90%] max-w-2xl rounded-2xl bg-white shadow-2xl">
        {/* 헤더 */}
        <div className="flex items-center justify-between border-b border-gray-200 p-6">
          <h1 className="text-2xl font-bold text-gray-800">마이페이지</h1>
          <button onClick={onClose} className="cursor-pointer rounded-full p-2 transition-colors hover:bg-gray-100">
            <IoMdClose className="text-2xl text-gray-500" />
          </button>
        </div>

        {/* 탭 네비게이션 */}
        <div className="flex border-b border-gray-200">
          {[
            { id: 'profile', label: '프로필', icon: FaUser },
            { id: 'danger', label: '계정 관리', icon: FaShieldAlt },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as 'profile' | 'danger')}
                className={`flex cursor-pointer items-center gap-2 px-6 py-4 font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary text-primary border-b-2'
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                }`}
              >
                <Icon className="text-lg" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 탭 콘텐츠 */}
        <div className="p-6">
          {activeTab === 'profile' && renderProfileTab()}
          {activeTab === 'danger' && renderDangerTab()}
        </div>
      </div>
    </div>
  );
};

export default MyPageModal;
