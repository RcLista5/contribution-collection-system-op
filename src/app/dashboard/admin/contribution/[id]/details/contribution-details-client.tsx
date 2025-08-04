'use client';

import type { RootState } from 'src/store';

import { useSelector } from 'react-redux';

import { CollectionDetailsView } from 'src/sections/contribution/view/collection-details-view';

export function ContributorDetailsClient() {
  const collectionData = useSelector((state: RootState) => state.collection.selected);
  return <CollectionDetailsView collectionData={collectionData} />;
}
