'use client';

import type { IOpInformationItem } from 'src/types/op-information';

import { supabase } from 'src/lib/supabase';

// ----------------------------------------------------------------------

export const createOpInformation = async (
  opInformation: IOpInformationItem
): Promise<IOpInformationItem> => {
  try {
    const file = opInformation.president_signature ?? null;
    let fotoUrl = opInformation.president_signature?.name ?? '';
    if (file) {
      const fileName = `signatures/${Date.now()}_${file.name}`;
      // Subir archivo
      const { error: uploadError } = await supabase.storage.from('media').upload(fileName, file);
      if (uploadError) throw uploadError;
      const {
        data: { publicUrl },
      } = supabase.storage.from('media').getPublicUrl(fileName);
      fotoUrl = publicUrl;
    }
    const { president_signature: _, data_id: __, ...restOpInformation } = opInformation ?? {};
    const opInformationData = {
      ...restOpInformation,
      president_signature_url: fotoUrl,
    };

    // const { data, error } = await supabase
    //   .rpc('fn_create_opInformation', {
    //     p_opInformation_json: opInformationData,
    //   })
    //   .select('*')
    //   .single();
    console.log('opInformationData', opInformationData);
    const { data, error } = await (supabase as any)
      .from('political_organization_data')
      .insert(opInformationData)
      .select('*')
      .single();
    console.log('dataerror:', error);
    console.log('data:', data);
    if (error) throw error;
    return data as IOpInformationItem;
  } catch (error) {
    console.error('Error al crear el organización política:', error);
    throw new Error(`Error al crear el organización política: ${error}`);
  }
};

export const updateOpInformation = async (
  opInformation: IOpInformationItem
): Promise<IOpInformationItem> => {
  try {
    const file = opInformation.president_signature ?? null;
    let fotoUrl = opInformation.president_signature?.name ?? '';
    if (file) {
      const fileName = `signatures/${Date.now()}_${file.name}`;
      // Subir archivo
      const { error: uploadError } = await supabase.storage.from('media').upload(fileName, file);
      if (uploadError) throw uploadError;
      const {
        data: { publicUrl },
      } = supabase.storage.from('media').getPublicUrl(fileName);
      fotoUrl = publicUrl;
    }
    const { president_signature: _, ...restOpInformation } = opInformation ?? {};
    const opInformationData = {
      ...restOpInformation,
      president_signature_url: fotoUrl,
    };

    const { data, error } = await (supabase as any)
      .from('political_organization_data')
      .update(opInformationData)
      .eq('data_id', opInformationData.data_id)
      .select('*')
      .single();
    if (error) throw error;
    return data as IOpInformationItem;
  } catch (error) {
    console.error('Error al actualizar el organización política:', error);
    throw new Error(`Error al actualizar el organización política: ${error}`);
  }
};

export const getAllOpInformations = async (): Promise<IOpInformationItem> => {
  try {
    const { data: opInformations, error } = await (supabase as any)
      .from('political_organization_data')
      .select('*')
      .limit(1)
      .eq('status', true)
      .maybeSingle();
    if (error) {
      throw error;
    }
    console.log('opInformations', opInformations);
    return opInformations || null;
  } catch (error) {
    console.error('Error fetching opInformations:', error);
    throw error;
  }
};
