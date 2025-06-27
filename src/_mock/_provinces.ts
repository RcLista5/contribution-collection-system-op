import type { IProvince } from "src/types/countries";

import { countries } from "./_countries";

const generateProvincesByCountry = (country_id: number, count = 10): IProvince[] =>
  Array.from({ length: count }, (_, i) => ({
    province_id: country_id * 100 + i + 1, // ID único (ej: 101, 102... para country 1)
    province_name: `Province ${country_id}-${i + 1}`,
    province_status: Math.random() > 0.2,
    country_id,
  }));

// Ejemplo: crear 100 provincias distribuidas en 10 países
const provinces: IProvince[] = countries.flatMap((country) =>
  generateProvincesByCountry(country.country_id, 10)
);

export const getProvincesByCountryId = (country_id: number): IProvince[] =>{
  console.log("provinces",provinces)
 const a = provinces.filter((province) => province.country_id === country_id);
 console.log("provincesRE:",a)
 return a;
}

