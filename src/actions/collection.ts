import type { SWRConfiguration } from 'swr';
import type { ICollectionItem, CollectionsData } from 'src/types/collection';

import useSWR from 'swr';
import { useMemo } from 'react';

import { fetcher, endpoints } from 'src/lib/axios';

// ----------------------------------------------------------------------

const swrOptions: SWRConfiguration = {
  revalidateIfStale: false,
  revalidateOnFocus: false,
  revalidateOnReconnect: false,
};

// ----------------------------------------------------------------------



export function useGetCollections() {
  const url = endpoints.collection.list;
  const { data, isLoading, error, isValidating } = useSWR<CollectionsData>(url, fetcher, {
    ...swrOptions,
  });
  const memoizedValue = useMemo(
    () => ({
      collections: data?.products || [],
      collectionsLoading: isLoading,
      collectionsError: error,
      collectionsValidating: isValidating,
      collectionsEmpty: !isLoading && !isValidating && !data?.products.length,
    }),
    [data?.products, error, isLoading, isValidating]
  );

  return memoizedValue;
}

// ----------------------------------------------------------------------

type CollectionData = {
  products: ICollectionItem;
};

export function useGetCollection(collectionId: string) {
  console.log("collectionId",collectionId)
  const url = collectionId ? [endpoints.collection.details, { params: { collectionId } }] : '';

  const { data, isLoading, error, isValidating } = useSWR<CollectionData>(url, fetcher, {
    ...swrOptions,
  });

  const memoizedValue = useMemo(
    () => ({
      collection: data?.products,
      collectionLoading: isLoading,
      collectionError: error,
      collectionValidating: isValidating,
    }),
    [data?.products, error, isLoading, isValidating]
  );

  return memoizedValue;
}

// ----------------------------------------------------------------------

type SearchResultsData = {
  results: ICollectionItem[];
};

export function useSearchCollections(query: string) {
  const url = query ? [endpoints.collection.search, { params: { query } }] : '';

  const { data, isLoading, error, isValidating } = useSWR<SearchResultsData>(url, fetcher, {
    ...swrOptions,
    keepPreviousData: true,
  });
  console.log("useSearchCollections")
  const memoizedValue = useMemo(
    () => ({
      searchResults: data?.results || [],
      searchLoading: isLoading,
      searchError: error,
      searchValidating: isValidating,
      searchEmpty: !isLoading && !isValidating && !data?.results.length,
    }),
    [data?.results, error, isLoading, isValidating]
  );

  return memoizedValue;
}
