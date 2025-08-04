import type {
  IUserType,
  IUpdateAdmin,
  IAdminDetails,
  IRegisterAdminPayload,
} from 'src/types/users';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import {
  updateAdmin,
  deleteAdmin,
  getAllAdmins,
  getAdminById,
  updateAccount,
  fetchUserTypes,
  registerFullAdmin,
} from 'src/providers/supabase/user-provider';

// GET user types
export const useUserTypes = () =>
  useQuery<IUserType[]>({
    queryKey: ['user_types'],
    queryFn: fetchUserTypes,
  });

// GET all
export const useAdmins = () =>
  useQuery<IAdminDetails[]>({
    queryKey: ['admins'],
    queryFn: getAllAdmins,
  });

// GET one

export const useAdmin = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => getAdminById(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin'] });
    },
  });
};
// export const useAdmin = () =>
//   useQuery<IAdminDetails | null>({
//     queryKey: ['admin', id],
//     queryFn: (id: string) => getAdminById(id),
//     enabled: !!id,
//   });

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

export const useUpdateAccount = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: IUpdateAdmin) => updateAccount(data),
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
