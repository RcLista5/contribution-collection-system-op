'use client';

import { DashboardContent } from 'src/layouts/dashboard';

import { ContributorDetailsSkeleton } from 'src/sections/contributor/contributor-skeleton';

// ----------------------------------------------------------------------

export default function Loading() {
  return (
    <DashboardContent sx={{ pt: 5 }}>
      <ContributorDetailsSkeleton />
    </DashboardContent>
  );
}
