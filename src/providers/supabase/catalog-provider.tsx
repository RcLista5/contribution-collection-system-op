'use client';

import type { ICatalogs } from 'src/types/catalog';

import { supabase } from 'src/lib/supabase';


export const getCatalogByParents  = async (parent: string[]): Promise<ICatalogs[]> => {
  try {
    const { data: catalogs, error } = await supabase.rpc('fn_get_catalogs_grouped_by_parent', {
        i_parent_activity_mnemonics: parent,
      })
      .select('*')
      .single();
      // .from('catalogs')
      // .select('*')
      // .in('parent_activity_mnemonic', parent)
      // .eq('status', true);

    if (error) {
      throw error;
    }
    return catalogs || [];
  } catch (error) {
    console.error('Error fetching catalogs:', error);
    throw error;
  }
};
