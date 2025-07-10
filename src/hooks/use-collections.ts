import type { ICollection } from 'src/types/collection';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import {
  getCollections,
  createCollection,
  updateCollection,
  deleteCollection,
  getCollectionById,
} from 'src/providers/supabase/collection-provider';

export const useCollections = () =>
  useQuery<ICollection[]>({
    queryKey: ['collections'],
    queryFn: getCollections,
  });

export const useCollectionById = (id: number) =>
  useQuery<ICollection>({
    queryKey: ['collection', id],
    queryFn: () => getCollectionById(id)
  });


export const useCreateCollection = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createCollection,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['collections'] });
    }
  });
};

export const useUpdateCollection = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...collection }: Omit<ICollection, 'collection_id'> & { id: number }) =>
      updateCollection(id, collection),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['collections'] });
    }
  });
};

export const useDeleteCollection = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteCollection,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['collections'] });
    }
  });
};
