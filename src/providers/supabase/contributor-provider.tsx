'use client';

import type {
  IContributorCard,
  IContributorItem,
  IContributorDetails,
} from 'src/types/contributor';

import { supabase } from 'src/lib/supabase';

// ----------------------------------------------------------------------
export const validateUniqueContributorDni = async (contributor_dni: string): Promise<boolean> => {
  const { data: existing, error } = await (supabase as any)
    .from('contributors')
    .select('contributor_id')
    .eq('contributor_dni', contributor_dni)
    .eq('status', true)
    .maybeSingle();

  if (error) {
    console.error('Error al validar el DNI:', error);
    return false;
  }

  return !existing;
};

export const createContributor = async (
  contributor: IContributorItem
): Promise<IContributorItem> => {
  try {
    const file = contributor.photo ?? null;
    let fotoUrl = contributor.photo.name ?? '';
    if (file && fotoUrl) {
      const fileName = `contributors_photo/${Date.now()}_${file.name}`;
      const { error: uploadError } = await supabase.storage.from('media').upload(fileName, file);
      if (uploadError) throw uploadError;
      const {
        data: { publicUrl },
      } = supabase.storage.from('media').getPublicUrl(fileName);
      fotoUrl = publicUrl;
    }
    // const { photo: _, ...restContributor } = contributor ?? {};

    const fileContributorCopyDni = contributor.contributor_copy_dni ?? null;
    let contributorCopyDniUrl = contributor.contributor_copy_dni.name ?? '';
    if (file) {
      const fileNameContributorCopyDni = `contributors_dni/${Date.now()}_${fileContributorCopyDni.name}`;
      const { error: uploadError } = await supabase.storage
        .from('media')
        .upload(fileNameContributorCopyDni, fileContributorCopyDni);
      if (uploadError) throw uploadError;
      const {
        data: { publicUrl },
      } = supabase.storage.from('media').getPublicUrl(fileNameContributorCopyDni);
      contributorCopyDniUrl = publicUrl;
    }
    // const { photo: _, ...restContributor } = contributor ?? {};
    const restContributor = { ...(contributor ?? {}) };
    if ('photo' in restContributor) {
      delete (restContributor as { photo?: unknown }).photo;
    }
    if ('contributor_copy_dni' in restContributor) {
      delete (restContributor as { contributor_copy_dni?: unknown }).contributor_copy_dni;
    }

    const contributorData = {
      ...restContributor,
      photo_url: fotoUrl,
      contributor_copy_dni_url: contributorCopyDniUrl,
    };

    const { data, error } = await supabase.rpc('fn_create_contributor', {
      p_contributor_json: contributorData,
    });

    if (error) throw error;
    return data as IContributorItem;
  } catch (error) {
    console.error('Error al crear el aportante:', error);
    throw new Error(`Error al crear el aportante: ${error}`);
  }
};

export const updateContributor = async (
  contributor: IContributorItem
): Promise<IContributorItem> => {
  try {
    const file = contributor.photo ?? null;
    let fotoUrl = contributor.photo.name ?? '';
    if (file && fotoUrl) {
      console.log('entra file1:', file);
      const originalName = decodeURIComponent(file.name);

      const cleanedName = originalName.includes('_')
        ? originalName.substring(originalName.indexOf('_') + 1)
        : originalName;
      const fileName = `contributors_photo/${Date.now()}_${cleanedName}`;
      const { error: uploadError } = await supabase.storage.from('media').upload(fileName, file);
      if (uploadError) throw uploadError;
      const {
        data: { publicUrl },
      } = supabase.storage.from('media').getPublicUrl(fileName);
      fotoUrl = publicUrl;
    }

    const fileContributorCopyDni = contributor.contributor_copy_dni ?? null;
    let contributorCopyDniUrl = contributor.contributor_copy_dni.name ?? '';
    if (fileContributorCopyDni) {
      const originalName = decodeURIComponent(fileContributorCopyDni.name);

      const cleanedName = originalName.includes('_')
        ? originalName.substring(originalName.indexOf('_') + 1)
        : originalName;
      const fileNameContributorCopyDni = `contributors_dni/${Date.now()}_${cleanedName}`;
      const { error: uploadError } = await supabase.storage
        .from('media')
        .upload(fileNameContributorCopyDni, fileContributorCopyDni);
      if (uploadError) throw uploadError;
      const {
        data: { publicUrl },
      } = supabase.storage.from('media').getPublicUrl(fileNameContributorCopyDni);
      contributorCopyDniUrl = publicUrl;
    }

    const { ...restContributor } = contributor ?? {};
    const contributorData = {
      ...restContributor,
      photo_url: fotoUrl,
      contributor_copy_dni_url: contributorCopyDniUrl,
    };
    const { data, error } = await supabase.rpc('fn_update_contributor', {
      p_contributor_json: contributorData,
    });

    if (error) throw error;
    return data as IContributorItem;
  } catch (error) {
    console.error('Error al actualizar el aportante:', error);
    throw new Error(`Error al actualizar el aportante: ${error}`);
  }
};

export const getContributors = async (): Promise<IContributorDetails[]> => {
  try {
    const { data: contributors, error } = await supabase.rpc('fn_get_contributors');
    if (error) {
      throw error;
    }
    return contributors || [];
  } catch (error) {
    console.error('Error fetching contributors:', error);
    throw error;
  }
};

export const getContributorById = async (contributor_id: number): Promise<IContributorDetails> => {
  try {
    const { data, error } = await supabase.rpc('fn_get_contributor_by_id', {
      i_contributor_id: contributor_id,
    });
    if (error) {
      throw error;
    }
    return data;
  } catch (error) {
    console.error('Error fetching catalogs:', error);
    throw error;
  }
};

export const getCardContributorById = async (contributor_id: number): Promise<IContributorCard> => {
  try {
    const { data, error } = await supabase.rpc('fn_get_contributor_card_by_id', {
      i_contributor_id: contributor_id,
    });

    if (error) {
      throw error;
    }
    return data;
  } catch (error) {
    console.error('Error fetching catalogs:', error);
    throw error;
  }
};

export const deleteContributor = async (contributor_id: number) => {
  const { error } = await supabase.rpc('fn_delete_contributor', {
    i_contributor_id: contributor_id,
  });
  if (error) throw error;
};
