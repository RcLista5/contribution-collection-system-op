export interface AuthBase {
  email: string;
  password: string;
}

export interface AuthVerify {
  token: string;
}

export interface AuthState {
  // isAuthenticated: boolean;
  // token: string | null;
  user: any | null;
}
