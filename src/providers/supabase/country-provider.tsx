'use client';

import type { ICounty, ICountry, IProvince } from 'src/types/countries';
import { supabase } from 'src/lib/supabase';

export const fetchCountries = async (): Promise<ICountry[]> => {
  try {
    const { data: countriesRaw, error } = await (supabase as any)
      .from('countries')
      .select('*')
      .eq('status', true);

    const countries = countriesRaw?.map((c: any) => ({
      ...c,
      name: c.name?.trim(),
    }));
    if (error) {
      throw error;
    }
    return countries || [];
  } catch (error) {
    console.error('Error fetching catalogs:', error);
    throw error;
  }
};

export const getProvincesByCountry = async (id_country: number): Promise<IProvince[]> => {
  try {
    const { data: provincesRaw, error } = await (supabase as any)
      .from('provinces')
      .select('*')
      .eq('country_id', id_country)
      .eq('status', true);

    const provinces = provincesRaw?.map((province: any) => ({
      ...province,
      name: province.name?.trim(),
    }));
    if (error) {
      throw error;
    }
    return provinces || [];
  } catch (error) {
    console.error('Error fetching catalogs:', error);
    throw error;
  }
};

export const getCountiesByProvince = async (id_province: number): Promise<ICounty[]> => {
  try {
    const { data: countiesRaw, error } = await (supabase as any)
      .from('counties')
      .select('*')
      .eq('province_id', id_province)
      .eq('status', true);

    const counties = countiesRaw?.map((county: any) => ({
      ...county,
      name: county.name?.trim(),
    }));
    if (error) {
      throw error;
    }
    return counties || [];
  } catch (error) {
    console.error('Error fetching catalogs:', error);
    throw error;
  }
};

// export const getCountries  = async (parent: string[]): Promise<ICatalogs[]> => {
//   try {
//     const { data: catalogs, error } = await supabase.rpc('fn_get_catalogs_grouped_by_parent', {
//         i_parent_activity_mnemonics: parent,
//       })
//       .select('*')
//       .single();
//       // .from('catalogs')
//       // .select('*')
//       // .in('parent_activity_mnemonic', parent)
//       // .eq('status', true);

//     if (error) {
//       throw error;
//     }
//     return catalogs || [];
//   } catch (error) {
//     console.error('Error fetching catalogs:', error);
//     throw error;
//   }
// };
