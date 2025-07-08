'use client';

import { DashboardContent } from 'src/layouts/dashboard';

import { DetailsSkeleton } from 'src/components/skeleton/skeleton';

// ----------------------------------------------------------------------

export default function Loading() {
  return (
    <DashboardContent sx={{ pt: 5 }}>
      <DetailsSkeleton />
    </DashboardContent>
  );
}
