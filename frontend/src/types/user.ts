export type UserRole = "admin" | "Doctor" | "Patient" | "professor" | "doctor" | "patient" | "Professor"| "Admin";
export interface User {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  isActive?: boolean;
  dataCreated?: string;
  phone?: string;
  address?: string;
  insurance?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}