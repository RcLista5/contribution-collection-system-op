import type { SWRConfiguration } from 'swr';
import type { IContributorCard, IContributorItem } from 'src/types/contributor';

import useSWR from 'swr';
import { useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import { fetcher, endpoints } from 'src/lib/axios';
import {
  getContributors,
  createContributor,
  updateContributor,
  deleteContributor,
  getCardContributorById,
  validateUniqueContributorDni,
} from 'src/providers/supabase/contributor-provider';

export const useValidateUniqueContributorDni = (dni: string) =>
  useQuery<boolean>({
    queryKey: ['contributors', dni],
    queryFn: () => validateUniqueContributorDni(dni),
    enabled: !!dni,
  });

export const useCardContributorById = (id: number) =>
  useQuery<IContributorCard>({
    queryKey: ['contributors', id],
    queryFn: () => getCardContributorById(id),
  });


export const useCreateContributor = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (contributor: IContributorItem) => createContributor(contributor),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contributors'] });
    },
  });
};

export const useUpdateContributor = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (contributor: IContributorItem) => updateContributor(contributor),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contributors'] });
    },
  });
};

export const useDeleteContributor = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (contributor_id: number) => deleteContributor(contributor_id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contributors'] });
    },
  });
};

// GET

const swrOptions: SWRConfiguration = {
  revalidateIfStale: false,
  revalidateOnFocus: false,
  revalidateOnReconnect: false,
};

export function useContributors() {
  const url = endpoints.contributor.list;
  const { data, error, isLoading, isValidating } = useSWR(url, getContributors);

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
