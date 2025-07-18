import type {
  ICollectionBase,
  ICollectionUpdate,
  ICollectionDetails,
  IContributorsNames,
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
  useQuery<ICollectionDetails[]>({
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
    mutationFn: (collection_id: number) => deleteCollection(collection_id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['collections'] });
    },
  });
};
