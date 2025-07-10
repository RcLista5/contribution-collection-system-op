'use client';

import type { IContributorItem, IContributorDetails } from 'src/types/contributor';

import { supabase } from 'src/lib/supabase';

// ----------------------------------------------------------------------

export const createContributor = async (
  contributor: IContributorItem
): Promise<IContributorItem> => {
  try {
    const file = contributor.photo ?? null;
    let fotoUrl = contributor.photo.name ?? '';
    if (file) {
      const fileName = `contributors/${Date.now()}_${file.name}`;
      // Subir archivo
      const { error: uploadError } = await supabase.storage.from('media').upload(fileName, file);
      if (uploadError) throw uploadError;
      const {
        data: { publicUrl },
      } = supabase.storage.from('media').getPublicUrl(fileName);
      fotoUrl = publicUrl;
    }
    const { photo: _, ...restContributor } = contributor ?? {};
    const contributorData = {
      ...restContributor,
      photo_url: fotoUrl,
    };

    const { data, error } = await supabase
      .rpc('fn_create_contributor', {
        p_contributor_json: contributorData,
      })
      .select('*')
      .single();
    if (error) throw error;
    return data as IContributorItem;
  } catch (error) {
    console.error('Error creating contributor:', error);
    throw new Error(`Error creating contributor: ${error}`);
  }
};

export const updateContributor = async (
  contributor: IContributorItem
): Promise<IContributorItem> => {
  try {
    const file = contributor.photo ?? null;
    let fotoUrl = contributor.photo.name ?? '';
    if (file) {
      const fileName = `contributors/${Date.now()}_${file.name}`;
      // Subir archivo
      const { error: uploadError } = await supabase.storage.from('media').upload(fileName, file);
      if (uploadError) throw uploadError;
      const {
        data: { publicUrl },
      } = supabase.storage.from('media').getPublicUrl(fileName);
      fotoUrl = publicUrl;
    }
    const { photo: _, ...restContributor } = contributor ?? {};
    const contributorData = {
      ...restContributor,
      photo_url: fotoUrl,
    };

    const { data, error } = await (supabase as any)
      .from('contributors')
      .update(contributorData)
      .eq('contributor_id', contributorData.contributor_id)
      .select('*')
      .single();
    if (error) throw error;
    return data as IContributorItem;
  } catch (error) {
    console.error('Error creating contributor:', error);
    throw new Error(`Error creating contributor: ${error}`);
  }
};

export const getAllContributors = async (): Promise<IContributorDetails[]> => {
  try {
    const { data: contributors, error } = await (supabase as any)
      .from('contributors_with_catalog')
      .select('*');
    // .eq('status', true);
    if (error) {
      throw error;
    }
    console.log('contributors', contributors);
    return contributors || [];
  } catch (error) {
    console.error('Error fetching contributors:', error);
    throw error;
  }
};

/** **************************************
 * Sign in
 *************************************** */
// export const signInWithPassword = async ({
//   email,
//   password,
// }: SignInParams): Promise<AuthTokenResponsePassword> => {
//   const { data, error } = await supabase.auth.signInWithPassword({ email, password });
//   console.log('supabase', data);
//   if (error) {
//     console.error(error);
//     throw error;
//   }

//   return { data, error };
// };

// /** **************************************
//  * Sign up
//  *************************************** */
// export const signUp = async ({
//   email,
//   password,
//   firstName,
//   lastName,
// }: SignUpParams): Promise<AuthResponse> => {
//   const { data, error } = await supabase.auth.signUp({
//     email,
//     password,
//     options: {
//       emailRedirectTo: `${window.location.origin}${paths.dashboard.root}`,
//       data: { display_name: `${firstName} ${lastName}` },
//     },
//   });

//   if (error) {
//     console.error(error);
//     throw error;
//   }

//   if (!data?.user?.identities?.length) {
//     throw new Error('This user already exists');
//   }

//   return { data, error };
// };

// /** **************************************
//  * Sign out
//  *************************************** */
// export const signOut = async (): Promise<{
//   error: AuthError | null;
// }> => {
//   const { error } = await supabase.auth.signOut();

//   if (error) {
//     console.error(error);
//     throw error;
//   }

//   return { error };
// };

// /** **************************************
//  * Reset password
//  *************************************** */
// export const resetPassword = async ({
//   email,
// }: ResetPasswordParams): Promise<{ data: {}; error: null } | { data: null; error: AuthError }> => {
//   const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
//     redirectTo: `${window.location.origin}${paths.auth.supabase.updatePassword}`,
//   });

//   if (error) {
//     console.error(error);
//     throw error;
//   }

//   return { data, error };
// };

// /** **************************************
//  * Update password
//  *************************************** */
// export const updatePassword = async ({ password }: UpdatePasswordParams): Promise<UserResponse> => {
//   const { data, error } = await supabase.auth.updateUser({ password });

//   if (error) {
//     console.error(error);
//     throw error;
//   }

//   return { data, error };
// };
