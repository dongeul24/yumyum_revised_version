'use client';

import { useEffect } from 'react';
import { createClient } from '@/shared/utils/supabase/client';
import useAuthStore from '@/store/authStore';

const supabase = createClient();

const useAuthListener = () => {
  const setUser = useAuthStore((state) => state.setUser);

  // 사용자 데이터를 가져오는 공통 함수
  const fetchUserData = async (userId: string) => {
    const { data: userData, error } = await supabase
      .from('users')
      .select('id, email, nickname, created_at')
      .eq('id', userId)
      .single();

    if (error || !userData) {
      console.error('사용자 데이터 조회 실패:', error);
      return null;
    }

    return {
      id: userData.id,
      email: userData.email,
      nickname: userData.nickname || '',
    };
  };

  useEffect(() => {
    // 인증 상태 변경 리스너 (초기 상태 포함)
    const { data: authListener } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log('🔐 Auth state change:', event, session?.user?.id ? '사용자 있음' : '사용자 없음');

      if (session?.user) {
        const userData = await fetchUserData(session.user.id);
        if (userData) {
          setUser(userData);
        }
      } else {
        // 로그아웃 상태 처리
        setUser(null);
      }
    });

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, [setUser]);
};

export default useAuthListener;
