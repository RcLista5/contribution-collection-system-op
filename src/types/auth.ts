import type { IAdminDetails } from './users';

export interface AuthBase {
  email: string;
  password: string;
}

export interface AuthVerify {
  token: string;
}

export interface AuthState {
  user: any | null;
  userData: IAdminDetails | null;
}
