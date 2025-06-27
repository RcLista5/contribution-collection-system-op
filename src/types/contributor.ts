import type { IDateValue } from './common';

// ----------------------------------------------------------------------

export type ContributorsData = {
  products: IContributorItem[];
};

export type IContributorFilters = {
  rating: string;
  gender: string[];
  category: string;
  colors: string[];
  priceRange: number[];
};

export type IContributorTableFilters = {
  stock: string[];
  publish: string[];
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
  contributor_id: string;
  contributor_number: string;
  contributor_section: number;
  catalog_status: boolean;
  national_id: string;
  first_name: string;
  middle_name: string | null | undefined;
  last_name: string;
  second_last_name: string| null;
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
}
// export type IContributorItem = {
//   id: string;
//   sku: string;
//   name: string;
//   code: string;
//   price: number;
//   taxes: number;
//   tags: string[];
//   sizes: string[];
//   publish: string;
//   gender: string[];
//   coverUrl: string;
//   images: string[];
//   colors: string[];
//   quantity: number;
//   category: string;
//   available: number;
//   totalSold: number;
//   description: string;
//   totalRatings: number;
//   totalReviews: number;
//   createdAt: IDateValue;
//   inventoryType: string;
//   subDescription: string;
//   priceSale: number | null;
//   reviews: IContributorReview[];
//   newLabel: {
//     content: string;
//     enabled: boolean;
//   };
//   saleLabel: {
//     content: string;
//     enabled: boolean;
//   };
//   ratings: {
//     name: string;
//     starCount: number;
//     reviewCount: number;
//   }[];
// };
