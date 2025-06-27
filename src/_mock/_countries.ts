import type { ICountry } from "src/types/countries";

export const countries: ICountry[] = Array.from({ length: 10 }, (_, i) => ({
  country_id: i + 1,
  country_name: `Country ${i + 1}`,
  country_status: Math.random() > 0.1, // 90% activos
}));