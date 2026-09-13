// @AI-HINT: Route page for refund request wizard with safe param extraction and auth context
'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import RefundRequestWizard from '@/src/components/wizards/RefundRequestWizard';
import { useAuth } from '@/hooks/useAuth';
import Loading from '@/app/components/atoms/Loading/Loading';

function RefundRequestContent() {
  const searchParams = useSearchParams();
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <Loading text="Loading refund wizard..." />;
  }

  const paymentId = searchParams?.get('paymentId') || '';
  const parsedAmount = parseFloat(searchParams?.get('amount') || '0');
  const originalAmount = isNaN(parsedAmount) ? 0 : parsedAmount;
  const userId = searchParams?.get('userId') || user?.id || '';

  return (
    <RefundRequestWizard
      paymentId={paymentId}
      originalAmount={originalAmount}
      userId={userId}
    />
  );
}

export default function RefundRequestPage() {
  return (
    <Suspense fallback={<Loading text="Loading refund wizard..." />}>
      <RefundRequestContent />
    </Suspense>
  );
}
