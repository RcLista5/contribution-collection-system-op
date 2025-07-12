import type {
  ICollectionBase,
  ICollectionUpdate,
  ICollectionDetails,
  IContributorsNames,
  ICollectionGrid,
} from 'src/types/collection';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import {
  getCollections,
  createCollection,
  updateCollection,
  deleteCollection,
  getCollectionById,
  getContributorsNames,
} from 'src/providers/supabase/collection-provider';

export const useContributorsNames = () =>
  useQuery<IContributorsNames[]>({
    queryKey: ['contributorsNames'],
    queryFn: getContributorsNames,
  });

export const useCollections = () =>
  useQuery<ICollectionGrid[]>({
    queryKey: ['collections'],
    queryFn: getCollections,
  });

export const useCollectionById = (id: number) =>
  useQuery<ICollectionDetails>({
    queryKey: ['collection', id],
    queryFn: () => getCollectionById(id),
  });

export const useCreateCollection = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createCollection,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['collections'] });
    },
  });
};

export const useUpdateCollection = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (collection: ICollectionUpdate) => updateCollection(collection),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['collections'] });
    },
  });
};

export const useDeleteCollection = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteCollection,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['collections'] });
    },
  });
};
