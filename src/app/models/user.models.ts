export interface User {
  id: number;
  username: string;
  password: string;
  email: string;
  company_id: number | null;
  factory_id: number | null;
  is_active: boolean;
  created_by: number | null;
  created_at: string;
  updated_by: number | null;      // ❗ HARUS ADA
  updated_at: string | null;
  deleted_by: number | null;
  deleted_at: string | null;
}