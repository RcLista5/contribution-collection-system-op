// ----------------------------------------------------------------------

import type { IDateValue } from './common';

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
  contribution_type: string[];
  institution: string[];
  collection_date?: {
    startDate: Date | null;
    endDate: Date | null;
  };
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
  reference_crca?: string;
  reference_cing?: string;
  contribution_amount: number;
  contribution_type_id: number;
  economic_activity_id: number;
  institution_id: number;
  role_id: number;
  bank_id: number;
  account_number: string;
  link_deposit: string;
}

export interface IContributor {
  id: number;
  dni: string;
  full_name: string;
  photo_url: string;
  affiliation_date: string;
}

export interface ICollectionDetails {
  id: number;
  collection_id: number;
  collection_date: string;
  deposit_number: string | null;
  reference_crca: string | null;
  reference_cing: string | null;
  contribution_number: number;
  bank: string;
  link_deposit: string;
  contribution_amount: number;
  contributor_id: number;
  contributor_dni: string;
  contributor_name: string;

  payment_type_id: number | null;
  payment_type: string | null;

  contribution_type_id: number | null;
  contribution_type: string | null;

  economic_activity_id: number | null;
  economic_activity: string | null;

  institution_id: number | null;
  institution: string | null;

  role_id: number | null;
  role: string | null;

  status?: boolean;
  created_at?: string;
  updated_at?: string;
  contributor: IContributor;

  bank_id: number | null;
  account_number: string | null;
}

export type ICollectionList = ICollectionDetails[];

export interface ICollectionWithUserId extends ICollectionBase {
  user_id: string;
}


export interface ICollectionUpdate extends ICollectionWithUserId {
  collection_id: number;
}

export interface IContributorsNames {
  contributor_id: number;
  name_text: string;
  dni: string;
}
