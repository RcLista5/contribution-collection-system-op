import type { IProvince } from 'src/types/countries';

import { getProvincesByCountry } from 'src/providers/supabase/country-provider';

export const getProvincesByCountryId = async (country_id: number): Promise<IProvince[]> =>
  await getProvincesByCountry(country_id);
