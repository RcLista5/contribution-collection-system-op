'use client';

import type { IContributorItem } from 'src/types/contributor';

import { supabase } from 'src/lib/supabase';

// ----------------------------------------------------------------------

// export type SignInParams = {
//   email: string;
//   password: string;
//   options?: SignInWithPasswordCredentials['options'];
// };

// export type SignUpParams = {
//   email: string;
//   password: string;
//   firstName: string;
//   lastName: string;
//   options?: SignUpWithPasswordCredentials['options'];
// };

// export type ResetPasswordParams = {
//   email: string;
//   options?: {
//     redirectTo?: string;
//     captchaToken?: string;
//   };
// };

// export type UpdatePasswordParams = {
//   password: string;
//   options?: {
//     emailRedirectTo?: string | undefined;
//   };
// };
export interface IContributor {
  contributor_id: number;
  contributor_number: string;
  contributor_dni: string;
  photo: File;
  first_name: string;
  middle_name: string;
  last_name: string;
  second_last_name: string;
  contributor_type_id: number;
  affiliation_year: number;
  birth_date: string;
  birth_country_id: number;
  birth_province_id: number;
  birth_county_id: number;
  residence_country_id: number;
  residence_province_id: number;
  residence_county_id: number;
  address: string;
  phone_number: string;
  mobile_number: string;
  email: string;
  user_id: string;
}
export interface IContributorDetails extends IContributor {
  contributor_type_description: string;
  photo_url: string;
}
export const createContributor = async (
  contributor: IContributorItem
  // files: File[]
): Promise<IContributor> => {
  // console.log('contributor', contributor);
  try {
    const file = contributor.photo ?? null;
    let fotoUrl = contributor.photo.name ?? '';
    // Subir imagen si existe
    if (file) {
      const fileName = `contributors/${Date.now()}_${file.name}`;
      // Subir archivo
      const { error: uploadError } = await supabase.storage.from('media').upload(fileName, file);
      if (uploadError) throw uploadError;
      // Obtener URL pública
      const {
        data: { publicUrl },
      } = supabase.storage.from('media').getPublicUrl(fileName);
      fotoUrl = publicUrl;
    }
    console.log('publicUrl', fotoUrl);
    // Preparar el JSON completo
    const contributorData = {
      ...contributor,
      // catalog_status: true,
      // birth_country_id: 1,
      // birth_province_id: 1,
      // birth_county_id: 1,
      // residence_country_id: 1,
      // residence_province_id: 1,
      // residence_county_id: 1,
      // contributor_type_id: 2,
      photo_url: fotoUrl,
      // city_id: contributor.city_id,
      // opening_hours: contributor.opening_hours.map((oh) => ({
      //   day_week_id: oh.day_week_id,
      //   open_time: oh.open_time,
      //   close_time: oh.close_time,
      //   lunch_start_time: oh.lunch_start_time,
      //   lunch_end_time: oh.lunch_end_time,
      // })),
    };
    // Llamar a la función PostgreSQL
    console.log('contributorData', contributorData);
    const { data, error } = await supabase
      .rpc('fn_create_contributor', {
        p_contributor_json: contributorData,
      })
      .select('*')
      .single();
    if (error) throw error;
    return data as IContributor;
  } catch (error) {
    console.error('Error creating contributor:', error);
    throw new Error(`Error creating contributor: ${error}`);
  }
};

export const getAllContributors = async (): Promise<IContributorDetails[]> => {
  try {
    const { data: contributors, error } = await supabase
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
