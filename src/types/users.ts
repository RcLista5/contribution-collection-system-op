export interface IAdminCreate {
  id: string;
  dni: string;
  names: string;
  last_names: string;
  address?: string;
  phone_number?: string;
  user_type_id: number;
  gender?: 'F' | 'M';
  policy?: boolean;
  birth_date?: string;
}

export interface IAdminDetails extends IAdminCreate {
  created_at?: string;
  updated_at?: string;
  is_active?: boolean;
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
