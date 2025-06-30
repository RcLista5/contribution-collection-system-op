export interface ICountry {
  country_id: number;
  country_name: string;
  country_status: boolean;
}

export interface IProvince {
  province_id: number;
  province_name: string;
  province_status: boolean;
  country_id: number;
}

export interface ICounty {
  county_id: number;
  county_name: string;
  county_status: boolean;
  province_id: number;
}
