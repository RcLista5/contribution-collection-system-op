import type { IAdminCreate, IAdminDetails, IUserType } from 'src/types/users';

import { supabase } from 'src/lib/supabase';
import { supabaseServerClient } from 'src/lib/supabase-admin';

export const fetchUserTypes = async () => {
  const { data, error } = await supabase.rpc('fn_get_user_types');
  if (error) throw error;
  return data as IUserType[];
};

export const getAllAdmins = async () => {
  const { data, error } = await supabase.from('admin').select('*');

  if (error) throw error;
  return data as IAdminDetails[];
};

export const getAdminById = async (id: string) => {
  const { data, error } = await supabase.from('admin').select('*').eq('id', id).single();

  if (error) throw error;
  return data as IAdminDetails;
};

export const registerFullAdmin = async (
  email: string,
  password: string,
  adminData: Omit<IAdminCreate, 'id'>
): Promise<string> => {
  const authUser = await createAuthUser(email, password);
  console.log('Auth user created:', authUser, adminData);
  const newId = authUser.id;

  await createAdmin({ ...adminData, id: newId });

  return newId;
};

export const updateAdmin = async (payload: IAdminCreate): Promise<boolean> => {
  const { error, data } = await supabase.rpc('fn_update_admin', {
    i_data: payload,
  });
  if (error) throw error;
  return data;
};

export const deleteAdmin = async (id: string): Promise<boolean> => {
  const { error, data } = await supabase.rpc('fn_delete_admin', { i_id: id });
  if (error) throw error;
  return data;
};

const createAuthUser = async (email: string, password: string) => {
  const { data, error } = await supabaseServerClient.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });

  if (error) throw error;
  return data.user;
};

const createAdmin = async (adminData: Omit<IAdminCreate, 'id'>): Promise<string> => {
  const { data, error } = await supabase.rpc('fn_create_admin', {
    i_data: adminData,
  });
  if (error) throw error;
  return data;
};
