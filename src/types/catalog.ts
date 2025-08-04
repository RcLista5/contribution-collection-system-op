export interface ICatalogItem {
  catalog_id: number;
  parent_activity_code?: number | null;
  parent_activity_mnemonic?: string | null;
  child_activity_mnemonic: string;
  code: string;
  activity_name: string;
  status: boolean;
  value: string | null;
  observation?: string | null;
  created_at: Date;
  updated_at: Date;
}

export interface ICatalogs {
  parent_activity_mnemonic: string;
  catalogs: ICatalogItem[];
}
