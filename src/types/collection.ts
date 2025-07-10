import type { IDateValue } from './common';

// ----------------------------------------------------------------------

export type CollectionsData = {
  products: ICollectionItem[];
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

export interface ICollectionItem {
  collection_id:number;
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

export interface ICollection {
  collection_id?: number;
  contributor_id: number;
  collection_status: boolean;
  collection_date: string;
  payment_type_id: number;
  deposit_number?: string;
  reference_crca?: string;
  reference_cing?: string;
  contribution_amount: number;
  contribution_type_id: number;
  economic_activity_id: number;
  institution_id: number;
  role_id: number;
  status?: boolean;
  created_at?: string;
  updated_at?: string;
}

