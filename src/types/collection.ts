import type { IDateValue } from './common';

// ----------------------------------------------------------------------

export type CollectionsData = {
  collections: ICollectionDetails[];
};

export type ICollectionFilters = {
  rating: string;
  gender: string[];
  category: string;
  colors: string[];
  priceRange: number[];
};

export type ICollectionTableFilters = {
  stock: string[];
  publish: string[];
};

export type ICollectionReview = {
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

export interface ICollectionBase {
  contributor_id: number;
  collection_date: string;
  payment_type_id: number;
  deposit_number: string;
  reference_crca: string;
  reference_cing: string;
  contribution_amount: number;
  contribution_type_id: number;
  economic_activity_id: number;
  institution_id: number;
  role_id: number;
}

export interface IContributor {
  id: number;
  dni: string;
  full_name: string;
  photo_url: string;
  affiliation_year: number;
}

export interface ICollectionDetails {
  id: number;
  collection_id: number;
  collection_date: string;
  deposit_number: string | null;
  reference_crca: string | null;
  reference_cing: string | null;
  contribution_amount: number;

  contributor_id: number;
  contributor_dni: string;
  contributor_name: string;

  payment_type_id: number | null;
  payment_type_name: string | null;

  contribution_type_id: number | null;
  contribution_type_name: string | null;

  economic_activity_id: number | null;
  economic_activity_name: string | null;

  institution_id: number | null;
  institution_name: string | null;

  role_id: number | null;
  role_name: string | null;

  status?: boolean;
  created_at?: string;
  updated_at?: string;
  contributor: IContributor;
}

export type ICollectionList = ICollectionDetails[];

export interface ICollectionUpdate extends ICollectionBase {
  collection_id: number;
}

export interface IContributorsNames {
  contributor_id: number;
  name_text: string;
}
