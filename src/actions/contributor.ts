import type { SWRConfiguration } from 'swr';
import type { IContributorItem, ContributorsData } from 'src/types/contributor';

import useSWR from 'swr';
import { useMemo } from 'react';

import { fetcher, endpoints } from 'src/lib/axios';
import { getAllContributors } from 'src/providers/supabase/contributor-provider';

// ----------------------------------------------------------------------

const swrOptions: SWRConfiguration = {
  revalidateIfStale: false,
  revalidateOnFocus: false,
  revalidateOnReconnect: false,
};

// ----------------------------------------------------------------------



// export function useGetContributors() {
//   const url = endpoints.contributor.list;
//   const { data, isLoading, error, isValidating } = useSWR<ContributorsData>(url, fetcher, {
//     ...swrOptions,
//   });
//   const memoizedValue = useMemo(
//     () => ({
//       contributors: data?.products || [],
//       contributorsLoading: isLoading,
//       contributorsError: error,
//       contributorsValidating: isValidating,
//       contributorsEmpty: !isLoading && !isValidating && !data?.products.length,
//     }),
//     [data?.products, error, isLoading, isValidating]
//   );

//   return memoizedValue;
// }
export function useGetContributors() {
   const url = endpoints.contributor.list;
  const { data, error, isLoading, isValidating } = useSWR(
    url, // clave única para cache
    getAllContributors
  );

  const memoizedValue = useMemo(
    () => ({
      contributors: data || [],
      contributorsLoading: isLoading,
      contributorsError: error,
      contributorsValidating: isValidating,
      contributorsEmpty: !isLoading && !isValidating && !data?.length,
    }),
    [data, error, isLoading, isValidating]
  );

  return memoizedValue;
}

// ----------------------------------------------------------------------

type ContributorData = {
  products: IContributorItem;
};

export function useGetContributor(contributorId: string) {
  console.log("contributorId",contributorId)
  const url = contributorId ? [endpoints.contributor.details, { params: { contributorId } }] : '';

  const { data, isLoading, error, isValidating } = useSWR<ContributorData>(url, fetcher, {
    ...swrOptions,
  });

  const memoizedValue = useMemo(
    () => ({
      contributor: data?.products,
      contributorLoading: isLoading,
      contributorError: error,
      contributorValidating: isValidating,
    }),
    [data?.products, error, isLoading, isValidating]
  );

  return memoizedValue;
}

// ----------------------------------------------------------------------

type SearchResultsData = {
  results: IContributorItem[];
};

export function useSearchContributors(query: string) {
  const url = query ? [endpoints.contributor.search, { params: { query } }] : '';

  const { data, isLoading, error, isValidating } = useSWR<SearchResultsData>(url, fetcher, {
    ...swrOptions,
    keepPreviousData: true,
  });
  console.log("useSearchContributors")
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
