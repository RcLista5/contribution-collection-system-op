// ----------------------------------------------------------------------

export type ContributorsData = {
  contributors: IContributorItem[];
};

export type IContributorFilters = {
  contributor_number: string;
  // gender: string[];
  contributor_dni: string;
  // colors: string[];
  // priceRange: number[];
};

export type IContributorTableFilters = {
  contributor_type_description: string[];
  residence_province: string[];
  // contributor_number: string[];
};
export interface IContributorItem {
  contributor_id: number;
  contributor_number: string;
  contributor_dni: string;
  photo: File;
  first_name: string;
  middle_name: string;
  last_name: string;
  second_last_name: string;
  contributor_type_id: number;
  affiliation_date: string;
  institution_id: number;
  role_id: number;
  birth_date: string;
  birth_country_id: number;
  birth_province_id: number;
  birth_county_id: number;
  residence_country_id: number;
  residence_province_id: number;
  residence_county_id: number;
  address: string;
  phone_number: string;
  mobile_number: string;
  email: string;
  contributor_copy_dni: File;
  // contributor_copy_dni_url: string;
  user_id: string;
  created_at: string;
  updated_at: string;
  observation: string;
}
export interface IEditContributorItem extends IContributorItem {
  contributor_id: number;
}

export interface IContributorDetails extends IEditContributorItem, IContributorItem {
  contributor_type_description: string;
  role_description: string;
  institution_description: string;
  residence_province: string;
  photo_url: string;
  contributor_copy_dni_url: string;
}

export interface IContributorStore {
  contributorData: IContributorDetails;
  contributorList: IContributorDetails[];
  loading: boolean;
  error: string | null;
}

export interface IContributorCard {
  city: string;
  name: string;
  dni: string;
  code: string;
  birth_date: string;
  type: string;
  photo_url: string;
  affiliation_year: number;
  alias: string;
  contributor_copy_dni_url: string;
  president_alias: string;
  president_position: string;
  mobile_number: string;
  text_back_one: string;
  text_back_two: string;
  text_back_three: string;
  president_signature_url: string;
}
