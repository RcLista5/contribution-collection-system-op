'use client';

import type { ContributorWithContributions } from 'src/types/report-contributor-role';

import { supabase } from 'src/lib/supabase';

interface GetContributorWithContributionsParams {
  roleId?: number | string;
  startDate?: string;
  endDate?: string;
}

export const getContributorWithContributions = async ({
  roleId,
  startDate,
  endDate,
}: GetContributorWithContributionsParams): Promise<ContributorWithContributions[]> => {
  try {
    console.log('🚀 getContributorWithContributions called with:', {
      roleId,
      startDate,
      endDate,
    });

    if (!roleId) {
      console.log('❌ Role ID is required');
      throw new Error('Role ID is required');
    }

    console.log('📡 Calling Supabase RPC function...');
    const { data: collections, error } = await supabase.rpc(
      'fn_get_collections_by_role_and_date_range',
      {
        p_role_id: Number(roleId),
        p_start_date: startDate || null,
        p_end_date: endDate || null,
      }
    );

    if (error) {
      console.log('❌ Supabase error:', error);
      throw error;
    }

    console.log('✅ Supabase response:', collections);
    return collections || [];
  } catch (error) {
    console.error('💥 Error fetching contributors with contributions:', error);
    throw error;
  }
};
