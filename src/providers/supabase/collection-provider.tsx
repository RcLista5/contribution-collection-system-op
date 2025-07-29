import type {
  ICollectionBase,
  ICollectionUpdate,
  ICollectionDetails,
  IContributorsNames,
  ICollectionWithUserId,
} from 'src/types/collection';

import { supabase } from 'src/lib/supabase';

export const getCollections = async (): Promise<ICollectionDetails[]> => {
  const { data, error } = await supabase.rpc('fn_get_collections');
  if (error) throw error;
  return data;
};

export const fetchContributors = async (
  searchTerm: string,
  type: 1 | 2
): Promise<IContributorsNames[]> => {
  if (!searchTerm) return [];

  const { data, error } = await supabase.rpc('fn_search_contributors', {
    term: searchTerm,
    search_type: type,
  });

  if (error) throw new Error(error.message);
  return data;
};

export const getCollectionById = async (id: number): Promise<ICollectionDetails> => {
  const { data, error } = await supabase.rpc('fn_get_collection_by_id', { p_id: id });
  if (error) throw error;
  return data;
};

export const createCollection = async (
  collection: ICollectionWithUserId
): Promise<ICollectionDetails> => {
  const { data, error } = await supabase.rpc('fn_create_collection', {
    data: collection,
  });

  if (error) throw error;
  return data;
};

export const updateCollection = async (
  collection: ICollectionUpdate
): Promise<ICollectionDetails> => {
  const { data, error } = await supabase.rpc('fn_update_collection', {
    p_collection_id: collection.collection_id,
    p_contributor_id: collection.contributor_id,
    p_collection_date: collection.collection_date,
    p_payment_type_id: collection.payment_type_id,
    p_deposit_number: collection.deposit_number,
    p_reference_crca: collection.reference_crca,
    p_reference_cing: collection.reference_cing,
    p_contribution_amount: collection.contribution_amount,
    p_contribution_type_id: collection.contribution_type_id,
    p_economic_activity_id: collection.economic_activity_id,
    p_institution_id: collection.institution_id,
    p_role_id: collection.role_id,
    p_bank_id: collection.bank_id,
    p_account_number: collection.account_number,
    p_link_deposit: collection.link_deposit,
    p_user_id: collection.user_id,
  });
  if (error) throw error;
  return data;
};

export const deleteCollection = async (id: number) => {
  const { error } = await supabase.rpc('fn_delete_collection', { p_id: id });
  if (error) throw error;
};
