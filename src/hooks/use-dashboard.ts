import type { SWRConfiguration } from 'swr';

import useSWR from 'swr';
import { useMemo } from 'react';
// import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import {
  getUsersSummary,
  getContributorsSummary,
  getContributionsSummary,
  getTypeContributionsSummary,
  getContributionsAsambleaSummary,
  getContributionPerProvinceSummary,
  getContributionPerTypeProvinceSummary,
} from 'src/providers/supabase/dashboard-provider';

const swrOptions: SWRConfiguration = {
  revalidateIfStale: false,
  revalidateOnFocus: false, // Opcional: evita recarga al cambiar de pestaña
  revalidateOnReconnect: false,
  // shouldRetryOnError: true, // Reintentar automáticamente en caso de error
  // errorRetryCount: 3, // Número de reintentos
  // errorRetryInterval: 5000, // Intervalo entre reintentos (ms)
};

const defaultDataUsersSummary = {
  total: 0,
  percent: 0,
  categories: [],
  series: [],
};

export function useUsersSummary() {
  const keySWR = 'users_summary';
  const { data, error, isLoading, isValidating } = useSWR(keySWR, getUsersSummary, {
    ...swrOptions,
  });
  const memoizedValue = useMemo(
    () => ({
      users: data || defaultDataUsersSummary,
      usersLoading: isLoading,
      usersError: error,
      usersValidating: isValidating,
      usersEmpty: !isLoading && !isValidating && !data,
      // usersRefresh: mutate,
    }),
    [data, error, isLoading, isValidating]
  );

  return memoizedValue;
}

export function useContributorsSummary() {
  const keySWR = 'contributors_summary';
  const { data, error, isLoading, isValidating } = useSWR(keySWR, getContributorsSummary, {
    ...swrOptions,
  });
  const memoizedValue = useMemo(
    () => ({
      contributors: data || defaultDataUsersSummary,
      contributorsLoading: isLoading,
      contributorsError: error,
      contributorsValidating: isValidating,
      contributorsEmpty: !isLoading && !isValidating && !data,
      // contributorsRefresh: mutate,
    }),
    [data, error, isLoading, isValidating]
  );

  return memoizedValue;
}

export function useContributionsAsambleaSummary() {
  const keySWR = 'contributions_asamblea_summary';
  const { data, error, isLoading, isValidating } = useSWR(keySWR, getContributionsAsambleaSummary, {
    ...swrOptions,
  });
  const memoizedValue = useMemo(
    () => ({
      contributionsAsamblea: data || defaultDataUsersSummary,
      contributionsAsambleaLoading: isLoading,
      contributionsAsambleaError: error,
      contributionsAsambleaValidating: isValidating,
      contributionsAsambleaEmpty: !isLoading && !isValidating && !data,
    }),
    [data, error, isLoading, isValidating]
  );

  return memoizedValue;
}

export function useContributionsSummary() {
  const keySWR = 'contributions_summary';
  const { data, error, isLoading, isValidating } = useSWR(keySWR, getContributionsSummary, {
    // refreshInterval: 30000,
    // revalidateOnFocus: true,
  });
  const memoizedValue = useMemo(
    () => ({
      contributions: data || defaultDataUsersSummary,
      contributionsLoading: isLoading,
      contributionsError: error,
      contributionsValidating: isValidating,
      contributionsEmpty: !isLoading && !isValidating && !data,
      // contributionsRefresh: mutate,
    }),
    [data, error, isLoading, isValidating]
  );

  return memoizedValue;
}

const defaultTypeContributionsSummary = [
  {
    label: '',
    value: 0,
  },
];

export function useTypeContributionsSummary() {
  const keySWR = 'type_contributors_summary';
  const { data, error, isLoading, isValidating } = useSWR(keySWR, getTypeContributionsSummary, {
    // refreshInterval: 30000,
    // revalidateOnFocus: true,
  });
  const memoizedValue = useMemo(
    () => ({
      typeContributions: data || defaultTypeContributionsSummary,
      typeContributionsLoading: isLoading,
      typeContributionsError: error,
      typeContributionsValidating: isValidating,
      typeContributionsEmpty: !isLoading && !isValidating && !data,
      // contributionsRefresh: mutate,
    }),
    [data, error, isLoading, isValidating]
  );

  return memoizedValue;
}

const defaultContributionPerProvinceSummary = {
  categories: [],
  series: [
    {
      name: '',
      data: [
        {
          name: '',
          summary: 0,
          data: [],
        },
      ],
    },
  ],
};

export function useContributionPerProvinceSummary() {
  const keySWR = 'contribution_per_province';
  const { data, error, isLoading, isValidating } = useSWR(
    keySWR,
    getContributionPerProvinceSummary,
    {
      // refreshInterval: 30000,
      // revalidateOnFocus: true,
    }
  );

  const memoizedValue = useMemo(
    () => ({
      contributionPerProvince: data || defaultContributionPerProvinceSummary,
      contributionPerProvinceLoading: isLoading,
      contributionPerProvinceError: error,
      contributionPerProvinceValidating: isValidating,
      contributionPerProvinceEmpty: !isLoading && !isValidating && !data,
      // contributionsRefresh: mutate,
    }),
    [data, error, isLoading, isValidating]
  );

  return memoizedValue;
}

export function useContributionPerTypeProvinceSummary() {
  const keySWR = 'contribution_per_type_province';
  const { data, error, isLoading, isValidating } = useSWR(
    keySWR,
    getContributionPerTypeProvinceSummary,
    {
      // refreshInterval: 30000,
      // revalidateOnFocus: true,
    }
  );

  const memoizedValue = useMemo(
    () => ({
      contributionPerTypeProvince: data || defaultContributionPerProvinceSummary,
      contributionPerTypeProvinceLoading: isLoading,
      contributionPerTypeProvinceError: error,
      contributionPerTypeProvinceValidating: isValidating,
      contributionPerTypeProvinceEmpty: !isLoading && !isValidating && !data,
      // contributionsRefresh: mutate,
    }),
    [data, error, isLoading, isValidating]
  );

  return memoizedValue;
}
