import type {
    ContributorWithContributions
} from 'src/types/report-contributor-role';

import { useQuery } from '@tanstack/react-query';

import {
    getContributorWithContributions
} from 'src/providers/supabase/reports';

interface UseContributorWithContributionsParams {
  roleId?: number | string;
  startDate?: string;
  endDate?: string;
  enabled?: boolean;
}

export const useContributorWithContributions = ({ 
  roleId, 
  startDate, 
  endDate, 
  enabled = true 
}: UseContributorWithContributionsParams = {}) =>
  useQuery<ContributorWithContributions[]>({
    queryKey: ['contributor_with_contributions', roleId, startDate, endDate],
    queryFn: () => getContributorWithContributions({ roleId, startDate, endDate }),
    enabled: enabled && !!roleId,
  });
