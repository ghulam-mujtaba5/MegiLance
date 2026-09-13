// @AI-HINT: Portal route for main Dashboard - authoritative role resolution via useAuth
'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/useAuth';
import commonStyles from './Dashboard.common.module.css';
import lightStyles from './Dashboard.light.module.css';
import darkStyles from './Dashboard.dark.module.css';

const PortalDashboardPage = () => {
  const router = useRouter();
  const { resolvedTheme } = useTheme();
  const { user, isLoading, isAuthenticated } = useAuth();
  const themeStyles = resolvedTheme === 'dark' ? darkStyles : lightStyles;

  useEffect(() => {
    if (isLoading) return;
    if (!isAuthenticated && !user) {
      router.replace('/login?returnTo=/dashboard');
      return;
    }

    const role = (user?.user_type || user?.role || '').toLowerCase();
    if (role === 'admin') {
      router.replace('/admin/dashboard');
    } else if (role === 'freelancer') {
      router.replace('/freelancer/dashboard');
    } else if (role === 'client') {
      router.replace('/client/dashboard');
    } else {
      // Check stored preference only as last-resort fallback
      const portalArea = typeof window !== 'undefined' ? window.localStorage.getItem('portal_area') : null;
      const target = portalArea === 'admin' ? '/admin/dashboard'
        : portalArea === 'freelancer' ? '/freelancer/dashboard'
        : '/client/dashboard';
      router.replace(target);
    }
  }, [user, isLoading, isAuthenticated, router]);

  return (
    <div className={commonStyles.redirectWrapper}>
      <div className={cn(commonStyles.redirectSpinner, themeStyles.redirectSpinner)} />
      <p className={cn(commonStyles.redirectText, themeStyles.redirectText)}>
        Redirecting to your dashboard...
      </p>
    </div>
  );
};

export default PortalDashboardPage;
