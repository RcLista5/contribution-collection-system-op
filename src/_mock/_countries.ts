import { fetchCountries } from 'src/providers/supabase/country-provider';

// export const countries: ICountry[] = Array.from({ length: 10 }, (_, i) => ({
//   country_id: i + 1,
//   name: `Country ${i + 1}`,
//   status: Math.random() > 0.1, // 90% activos
// }));

// export const countries = await getCountries();
export async function getCountries() {
  return await fetchCountries();
}
