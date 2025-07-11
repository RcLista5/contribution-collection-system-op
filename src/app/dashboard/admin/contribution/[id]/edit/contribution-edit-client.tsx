'use client';

import type { RootState } from 'src/store';

import { useSelector } from 'react-redux';

import { ContributorEditView } from 'src/sections/contributor/view';

export function ContributorEditClient() {
  const contributorData = useSelector((state: RootState) => state.contributor.contributorData);

  return <ContributorEditView contributor={contributorData} />;
}
