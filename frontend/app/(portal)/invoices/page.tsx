// @AI-HINT: Root invoices page - redirects to role-specific invoices view using useAuth to avoid localStorage race conditions
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import Loading from '@/app/components/atoms/Loading/Loading';

export default function InvoicesRedirect() {
  const router = useRouter();
  const { user, isLoading, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isLoading) return;
    if (!isAuthenticated && !user) {
      router.replace('/login?returnTo=/invoices');
      return;
    }

    const role = (user?.user_type || user?.role || 'client').toLowerCase();
    if (role === 'freelancer') {
      router.replace('/freelancer/invoices');
    } else if (role === 'admin') {
      router.replace('/admin/payments');
    } else {
      router.replace('/client/invoices');
    }
  }, [user, isLoading, isAuthenticated, router]);

  return <Loading text="Loading invoices..." />;
}
