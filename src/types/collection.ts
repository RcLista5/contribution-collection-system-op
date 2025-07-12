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

export interface ICollectionDetails extends ICollectionUpdate {
  status?: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface IContributor {
  id: number;
  dni: string;
  full_name: string;
}

export interface ICollectionGrid {
  collection_id: number;
  collection_date: string;
  deposit_number: string;
  reference_crca: string;
  reference_cing: string;
  contribution_amount: number;
  contributor: IContributor;
  payment_type: string;
  contribution_type: string;
  economic_activity: string;
  institution: string;
  role: string;
  created_at: string;
  updated_at: string;
}

export interface ICollectionUpdate extends ICollectionBase {
  collection_id: number;
}

export interface IContributorsNames {
  contributor_id: number;
  name_text: string;
}
