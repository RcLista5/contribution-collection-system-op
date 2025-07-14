'use client';

import type {
  IContributorItem,
  IContributorCard,
  IContributorDetails,
} from 'src/types/contributor';

import { supabase } from 'src/lib/supabase';

// ----------------------------------------------------------------------
export const validateUniqueContributorDni = async (contributor_dni: string): Promise<boolean> => {
  const { data: existing, error } = await (supabase as any)
    .from('contributors')
    .select('contributor_id')
    .eq('contributor_dni', contributor_dni)
    .maybeSingle();

  if (error) {
    console.log('Error al validar el DNI:', error);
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
    if (file) {
      const originalName = decodeURIComponent(file.name);

      const cleanedName = originalName.includes('_')
        ? originalName.substring(originalName.indexOf('_') + 1)
        : originalName;
      const fileName = `contributors/${Date.now()}_${cleanedName}`;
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
    console.error('Error al actualizar el aportante:', error);
    throw new Error(`Error al actualizar el aportante: ${error}`);
  }
};

export const getAllContributors = async (): Promise<IContributorDetails[]> => {
  try {
    const { data: contributors, error } = await (supabase as any)
      .from('contributors_with_catalog')
      .select('*');
    if (error) {
      throw error;
    }
    return contributors || [];
  } catch (error) {
    console.error('Error fetching contributors:', error);
    throw error;
  }
};

export const getCardContributorById = async (contributor_id: number): Promise<IContributorCard> => {
  try {
    const { data, error } = await supabase.rpc('fn_get_contributor_card_by_id', {
      i_contributor_id: contributor_id,
    });
    console.log('data', data);
    // .select('*')
    // .single();
    if (error) {
      throw error;
    }
    return data;
  } catch (error) {
    console.error('Error fetching catalogs:', error);
    throw error;
  }
};
