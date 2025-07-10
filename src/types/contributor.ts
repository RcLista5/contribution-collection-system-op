import type { IDateValue } from './common';

// ----------------------------------------------------------------------

export type ContributorsData = {
  contributors: IContributorItem[];
};

export type IContributorFilters = {
  rating: string;
  gender: string[];
  category: string;
  colors: string[];
  priceRange: number[];
};

export type IContributorTableFilters = {
  first_name: string[];
  last_name: string[];
};

export type IContributorReview = {
  id: string;
  name: string;
  rating: number;
  comment: string;
  helpful: number;
  avatarUrl: string;
  postedAt: IDateValue;
  isPurchased: boolean;
  attachments?: string[];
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
  affiliation_year: number;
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
  user_id: string;
}
export interface IEditContributorItem extends IContributorItem {
  contributor_id: number;
}

// export interface IContributor {
//   contributor_id: number;
//   contributor_number: string;
//   contributor_dni: string;
//   photo: File;
//   first_name: string;
//   middle_name: string;
//   last_name: string;
//   second_last_name: string;
//   contributor_type_id: number;
//   affiliation_year: number;
//   birth_date: string;
//   birth_country_id: number;
//   birth_province_id: number;
//   birth_county_id: number;
//   residence_country_id: number;
//   residence_province_id: number;
//   residence_county_id: number;
//   address: string;
//   phone_number: string;
//   mobile_number: string;
//   email: string;
//   user_id: string;
// }
export interface IContributorDetails extends IEditContributorItem, IContributorItem {
  contributor_type_description: string;
  photo_url: string;
}

export interface IContributorStore {
  contributorData: IContributorDetails | null;
  contributorList: IContributorDetails[];
  loading: boolean;
  error: string | null;
}
