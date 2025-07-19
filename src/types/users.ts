export interface IAdminCreate {
  id?: string;
  dni: string;
  names: string;
  last_names: string;
  phone_number?: string;
  country_id?: number;
  province_id?: number;
  county_id?: number;
  address?: string;
  user_type_id: number;
  gender: 'F' | 'M';
  is_active?: boolean;
  birth_date: string;
}

export type IUserProfileCover = {
  name: string;
  email: string;
  id: string;
  userType: string;
  coverUrl: string;
  avatarUrl: string;
};

export interface IUpdateAdmin extends IAdminCreate {
  avatarFile?: File;
  avatar?: string;
}

export interface IAdminDetails extends IUpdateAdmin {
  full_info: string;
  email: string;
  country_name: string;
  province_name: string;
  county_name: string;
  user_type_name: string;
  created_at?: string;
  updated_at?: string;
}

export interface IRegisterAdminPayload {
  email: string;
  password: string;
  adminData: IAdminCreate;
}

export type IUsersTableFilters = {
  stock: string[];
  publish: string[];
};

export interface IUserType {
  id: number;
  description: string;
  created_at: string;
  updated_at: string;
  is_active: boolean;
}
