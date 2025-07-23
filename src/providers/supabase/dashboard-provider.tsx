'use client';

import type {
  ISummary,
  ITypeContributorSummary,
  IContributionPerProvinceSummary,
} from 'src/types/dashboard';

import { supabase } from 'src/lib/supabase';

export const getUsersSummary = async (): Promise<ISummary> => {
  try {
    const { data, error } = await supabase.rpc('fn_get_dashboard_users_summary');
    if (error) {
      throw error;
    }
    return data || null;
  } catch (error) {
    console.error('Error fetching usersSummary:', error);
    throw error;
  }
};

export const getContributorsSummary = async (): Promise<ISummary> => {
  try {
    const { data, error } = await supabase.rpc('fn_get_dashboard_contributors_summary');
    if (error) {
      throw error;
    }
    return data || null;
  } catch (error) {
    console.error('Error fetching contributorsSummary:', error);
    throw error;
  }
};

export const getContributionsSummary = async (): Promise<ISummary> => {
  try {
    const { data, error } = await supabase.rpc('fn_get_dashboard_contributions_summary');
    if (error) {
      throw error;
    }
    return data || null;
  } catch (error) {
    console.error('Error fetching contributionsSummary:', error);
    throw error;
  }
};

export const getContributionsAsambleaSummary = async (): Promise<ISummary> => {
  try {
    const { data, error } = await supabase.rpc('fn_get_dashboard_contributions_asamblea_summary');
    if (error) {
      throw error;
    }
    return data || null;
  } catch (error) {
    console.error('Error fetching contributionsAsambleaSummary:', error);
    throw error;
  }
};

export const getTypeContributionsSummary = async (): Promise<ITypeContributorSummary[]> => {
  try {
    const { data, error } = await supabase.rpc('fn_get_dashboard_type_contributors_amount_summary');
    if (error) {
      throw error;
    }
    return data || null;
  } catch (error) {
    console.error('Error fetching typeContributionsSummary:', error);
    throw error;
  }
};

export const getContributionPerProvinceSummary =
  async (): Promise<IContributionPerProvinceSummary> => {
    try {
      const { data, error } = await supabase.rpc('fn_get_contribution_per_province_summary');
      if (error) {
        throw error;
      }
      return data || null;
    } catch (error) {
      console.error('Error fetching contributionPerProvinceSummary:', error);
      throw error;
    }
  };

export const getContributionPerTypeProvinceSummary =
  async (): Promise<IContributionPerProvinceSummary> => {
    try {
      const { data, error } = await supabase.rpc(
        'fn_get_contribution_per_type_contributor_and_province_summary'
      );
      if (error) {
        throw error;
      }
      return data || null;
    } catch (error) {
      console.error('Error fetching contributionPerTypeProvinceSummary:', error);
      throw error;
    }
  };
