// @AI-HINT: Root workroom redirect - routes users to their role-specific contracts/workspace
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import Loading from '@/app/components/atoms/Loading/Loading';

export default function WorkroomRedirect() {
  const router = useRouter();
  const { user, isLoading, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isLoading) return;
    if (!isAuthenticated && !user) {
      router.replace('/login?returnTo=/workroom');
      return;
    }

    const role = (user?.user_type || user?.role || 'client').toLowerCase();
    if (role === 'freelancer') {
      router.replace('/freelancer/contracts');
    } else if (role === 'admin') {
      router.replace('/admin/projects');
    } else {
      router.replace('/client/contracts');
    }
  }, [user, isLoading, isAuthenticated, router]);

  return <Loading text="Loading workroom..." />;
}
