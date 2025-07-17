export interface IAdminCreate {
  id?: string;
  dni: string;
  names: string;
  last_names: string;
  phone_number?: string;
  country?: string;
  state?: string;
  city?: string;
  address?: string;
  user_type_id: number;
  gender: 'F' | 'M';
  is_active?: boolean;
  birth_date: string;
}

export interface IUpdateAdmin extends IAdminCreate {
  avatar?: string;
}

export interface IAdminDetails extends IUpdateAdmin {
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
