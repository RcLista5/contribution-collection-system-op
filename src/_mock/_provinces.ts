import type { IProvince } from 'src/types/countries';

// import { countries } from './_countries';
import { getProvincesByCountry } from 'src/providers/supabase/country-provider';

// const generateProvincesByCountry = (country_id: number, count = 10): IProvince[] =>
//   Array.from({ length: count }, (_, i) => ({
//     province_id: country_id * 100 + i + 1, // ID único (ej: 101, 102... para country 1)
//     name: `Province ${country_id}-${i + 1}`,
//     status: Math.random() > 0.2,
//     country_id,
//   }));

// // Ejemplo: crear 100 provincias distribuidas en 10 países
// export const provinces: IProvince[] = countries.flatMap((country) =>
//   generateProvincesByCountry(country.country_id, 10)
// );

// export const getProvincesByCountryId = (country_id: number): IProvince[] =>
//   provinces.filter((province) => province.country_id === country_id);

export const getProvincesByCountryId = async (country_id: number): Promise<IProvince[]> =>
  await getProvincesByCountry(country_id);
