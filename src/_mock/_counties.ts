import type { ICounty } from 'src/types/countries';

// import { provinces } from "./_provinces";
import { getCountiesByProvince } from 'src/providers/supabase/country-provider';
// const generateCountiesByProvince = (province_id: number, count = 10): ICounty[] =>
//   Array.from({ length: count }, (_, i) => ({
//     county_id: province_id * 100 + i + 1, // ID único (ej: 101, 102... para Province 1)
//     name: `County ${province_id}-${i + 1}`,
//     status: Math.random() > 0.2,
//     province_id,
//   }));
// // const countries = getProvincesByProvinceId
// // Ejemplo: crear 100 provincias distribuidas en 10 países
// const counties: ICounty[] = provinces.flatMap((Province) =>
//   generateCountiesByProvince(Province.province_id, 10)
// );

// export const getCountiesByProvinceId = (province_id: number): ICounty[] =>
// counties.filter((county) => county.province_id === province_id);

export const getCountiesByProvinceId = async (province_id: number): Promise<ICounty[]> =>
  await getCountiesByProvince(province_id);
