
import type { ICollection } from 'src/types/collection';

import { supabase } from 'src/lib/supabase';

export const getCollections = async (): Promise<ICollection[]> => {
  const { data, error } = await supabase.rpc('fn_get_collections');
  if (error) throw error;
  return data;
};

export const getCollectionById = async (id: number): Promise<ICollection> => {
  const { data, error } = await supabase.rpc('fn_get_collection_by_id', { p_id: id });
  if (error) throw error;
  return data;
};

export const createCollection = async (collection: Omit<ICollection, 'collection_id' | 'created_at' | 'updated_at' | 'status'>) => {
  const { data, error } = await supabase.rpc('fn_create_collection', {
    ...collection,
    p_contributor_id: collection.contributor_id,
    p_collection_status: collection.collection_status,
    p_collection_date: collection.collection_date,
    p_payment_type_id: collection.payment_type_id,
    p_deposit_number: collection.deposit_number,
    p_reference_crca: collection.reference_crca,
    p_reference_cing: collection.reference_cing,
    p_contribution_amount: collection.contribution_amount,
    p_contribution_type_id: collection.contribution_type_id,
    p_economic_activity_id: collection.economic_activity_id,
    p_institution_id: collection.institution_id,
    p_role_id: collection.role_id
  });
  if (error) throw error;
  return data;
};

export const updateCollection = async (id: number, collection: Omit<ICollection, 'created_at' | 'updated_at' | 'status'>) => {
  const { data, error } = await supabase.rpc('fn_update_collection', {
    p_collection_id: id,
    ...collection,
    p_contributor_id: collection.contributor_id,
    p_collection_status: collection.collection_status,
    p_collection_date: collection.collection_date,
    p_payment_type_id: collection.payment_type_id,
    p_deposit_number: collection.deposit_number,
    p_reference_crca: collection.reference_crca,
    p_reference_cing: collection.reference_cing,
    p_contribution_amount: collection.contribution_amount,
    p_contribution_type_id: collection.contribution_type_id,
    p_economic_activity_id: collection.economic_activity_id,
    p_institution_id: collection.institution_id,
    p_role_id: collection.role_id
  });
  if (error) throw error;
  return data;
};

// Delete (soft delete)
export const deleteCollection = async (id: number) => {
  const { error } = await supabase.rpc('fn_delete_collection', { p_id: id });
  if (error) throw error;
};
