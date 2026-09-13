// @AI-HINT: Route page for support ticket wizard with safe param fallback and auth context
'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import SupportTicketWizard from '@/src/components/wizards/SupportTicketWizard';
import { useAuth } from '@/hooks/useAuth';
import Loading from '@/app/components/atoms/Loading/Loading';

function SupportTicketContent() {
  const searchParams = useSearchParams();
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <Loading text="Loading support wizard..." />;
  }

  const userId = searchParams?.get('userId') || user?.id || '';
  const userEmail = searchParams?.get('userEmail') || user?.email || '';

  return (
    <SupportTicketWizard
      userId={userId}
      userEmail={userEmail}
    />
  );
}

export default function SupportTicketPage() {
  return (
    <Suspense fallback={<Loading text="Loading support wizard..." />}>
      <SupportTicketContent />
    </Suspense>
  );
}
