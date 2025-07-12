import type { ICounty } from 'src/types/countries';

import { getCountiesByProvince } from 'src/providers/supabase/country-provider';

export const getCountiesByProvinceId = async (province_id: number): Promise<ICounty[]> =>
  await getCountiesByProvince(province_id);
