import type { IContributorCard, IContributorItem, IContributorDetails } from 'src/types/contributor';

import useSWR from 'swr';
import { useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import {
  getContributors,
  createContributor,
  updateContributor,
  deleteContributor,
  getContributorById,
  getCardContributorById,
  validateUniqueContributorDni,
} from 'src/providers/supabase/contributor-provider';

export const useValidateUniqueContributorDni = (dni: string) =>
  useQuery<boolean>({
    queryKey: ['contributors', dni],
    queryFn: () => validateUniqueContributorDni(dni),
    enabled: !!dni,
  });

export const useContributorById = (id: number) =>
  useQuery<IContributorDetails>({
    queryKey: ['contributorDetail', id],
    queryFn: () => getContributorById(id),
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

export function useContributors() {
  const keySWR = 'contributors';
  const { data, error, isLoading, isValidating } = useSWR(keySWR, getContributors);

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

