import { fetchCountries } from 'src/providers/supabase/country-provider';

export async function getCountries() {
  return await fetchCountries();
}
