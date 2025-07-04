export interface ICountry {
  country_id: number;
  name: string;
  status: boolean;
}

export interface IProvince {
  province_id: number;
  name: string;
  status: boolean;
  country_id: number;
}

export interface ICounty {
  county_id: number;
  name: string;
  status: boolean;
  province_id: number;
}
