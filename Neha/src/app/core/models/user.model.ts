export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  memberSince?: string;
  preferredStyle?: string;
  address?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
}

export interface LoginCredentials {
  email: string;
  password?: string;
  rememberMe?: boolean;
}

export interface SignUpData {
  name: string;
  email: string;
  password?: string;
  confirmPassword?: string;
}
