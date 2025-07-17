import type {
  IAdminCreate,
  IUpdateAdmin,
  IAdminDetails,
  IRegisterAdminPayload,
  IUserType,
} from 'src/types/users';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import {
  getAllAdmins,
  getAdminById,
  registerFullAdmin,
  updateAdmin,
  deleteAdmin,
  fetchUserTypes,
} from 'src/providers/supabase/user-provider';

// GET user types
export const useUserTypes = () => {
  return useQuery<IUserType[]>({
    queryKey: ['user_types'],
    queryFn: fetchUserTypes,
  });
};

// GET all
export const useAdmins = () => {
  return useQuery<IAdminDetails[]>({
    queryKey: ['admins'],
    queryFn: getAllAdmins,
  });
};

// GET one
export const useAdmin = (id: string) => {
  return useQuery<IAdminDetails | null>({
    queryKey: ['admin', id],
    queryFn: () => getAdminById(id),
    enabled: !!id,
  });
};

// CREATE
export const useRegisterAdmin = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ email, password, adminData }: IRegisterAdminPayload) =>
      registerFullAdmin(email, password, adminData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admins'] });
    },
  });
};

// UPDATE
export const useUpdateAdmin = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: IUpdateAdmin) => updateAdmin(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admins'] });
    },
  });
};

// DELETE
export const useDeleteAdmin = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteAdmin(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admins'] });
    },
  });
};
