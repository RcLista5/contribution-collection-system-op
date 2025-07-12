'use client';

import type { RootState } from 'src/store';

import { useSelector } from 'react-redux';

import ContributorDetailsView from 'src/sections/contributor/view/contributor-details-view';

export function ContributorDetailsClient() {
  const contributorData = useSelector((state: RootState) => state.contributor.contributorData);

  return <ContributorDetailsView contributor={contributorData} />;
}
