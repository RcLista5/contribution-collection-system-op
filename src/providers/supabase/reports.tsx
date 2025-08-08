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
    if (!roleId) {
      throw new Error('Role ID is required');
    }

    const { data: collections, error } = await supabase.rpc(
      'fn_get_collections_by_role_and_date_range',
      {
        p_role_id: Number(roleId),
        p_start_date: startDate || null,
        p_end_date: endDate || null,
      }
    );

    if (error) {
      throw error;
    }

    return collections || [];
  } catch (error) {
    console.error('Error fetching contributors with contributions:', error);
    throw error;
  }
};
