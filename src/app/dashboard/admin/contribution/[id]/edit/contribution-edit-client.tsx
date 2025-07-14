'use client';

import type { RootState } from 'src/store';

import { useSelector } from 'react-redux';

import { CollectionEditView } from 'src/sections/contribution/view/collection-edit-view';

export function ContributorEditClient() {
  const collectionData = useSelector((state: RootState) => state.collection.selected);

  return <CollectionEditView currentCollection={collectionData} />;
}
