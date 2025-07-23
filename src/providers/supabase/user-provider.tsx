import type { IUserType, IAdminCreate, IUpdateAdmin, IAdminDetails } from 'src/types/users';

import { supabase } from 'src/lib/supabase';
import { supabaseServerClient } from 'src/lib/supabase-admin';

import { sendEmailActivationUser } from './mail-provider';

export const fetchUserTypes = async () => {
  const { data, error } = await supabase.rpc('fn_get_user_types');
  if (error) throw error;
  return data as IUserType[];
};

export const getAllAdmins = async () => {
  const { data, error } = await supabase.rpc('fn_get_all_admins');

  if (error) throw error;
  return data as IAdminDetails[];
};

export const getAdminById = async (id: string) => {
  const { error, data } = await supabase.rpc('fn_get_admin_by_id', { i_id: id });

  if (error) throw error;
  return data as IAdminDetails;
};

export const registerFullAdmin = async (
  email: string,
  password: string,
  adminData: Omit<IAdminCreate, 'id'>
): Promise<string> => {
  console.log('usaurio a crear:', adminData);
  const authUser = await createAuthUser(email, password, adminData?.names);
  const newId = authUser.id;

  await createAdmin(adminData, newId);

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

const createAuthUser = async (email: string, password: string, names: string) => {
  const { data, error } = await supabaseServerClient.auth.admin.createUser({
    email,
    password,
    email_confirm: false,
  });

  if (error) throw error;
  await sendEmailActivationUser(email, password, names);
  return data.user;
};

const createAdmin = async (
  adminData: Omit<IAdminCreate, 'id'>,
  userId: string
): Promise<string> => {
  const { data, error } = await supabase.rpc('fn_create_admin', {
    i_data: adminData,
    i_user_id: userId,
  });
  if (error) throw error;
  return data;
};

export const updateAccount = async (userData: IUpdateAdmin): Promise<boolean> => {
  try {
    const file = userData.avatarFile ?? null;
    let fotoUrl = '';

    if (file instanceof File) {
      const fileName = `users/${Date.now()}_${userData.names}_${userData.last_names}`;
      const { error: uploadError } = await supabase.storage.from('media').upload(fileName, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from('media').getPublicUrl(fileName);
      fotoUrl = data.publicUrl;
    }

    const { ...restUser } = userData;
    const payload = {
      ...restUser,
      avatar: fotoUrl,
    };

    const { data, error } = await supabase.rpc('fn_update_admin', {
      i_data: payload,
    });

    if (error) throw error;

    return data === true;
  } catch (error) {
    console.error('Error al actualizar el usuario:', error);
    throw new Error(`Error al actualizar el usuario: ${error}`);
  }
};
