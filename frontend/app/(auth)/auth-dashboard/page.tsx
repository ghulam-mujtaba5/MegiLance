// @AI-HINT: Legacy auth-dashboard redirect to root dashboard
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Loading from '@/app/components/atoms/Loading/Loading';

export default function AuthDashboardRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/dashboard');
  }, [router]);

  return <Loading text="Redirecting to dashboard..." />;
}
