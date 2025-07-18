import type { IOpInformationItem } from 'src/types/op-information';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import {
  getOpInformation,
  createOpInformation,
  updateOpInformation,
} from 'src/providers/supabase/information-provider';

export const useOpInformation = () =>
  useQuery<IOpInformationItem>({
    queryKey: ['opInformation'],
    queryFn: getOpInformation,
  });

export const useCreateOpInformation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (collection: IOpInformationItem) => createOpInformation(collection),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['opInformation'] });
    },
  });
};

export const useUpdateOpInformation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (collection: IOpInformationItem) => updateOpInformation(collection),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['opInformation'] });
    },
  });
};
