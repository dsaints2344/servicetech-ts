export interface User {
  id: number;
  name: string;
  email: string;
  active: boolean;
  isAdmin: boolean;
  file_id: number | null;
  avatar: string | null;
  avatar_filename: string | null;
  created: string | null;
  created_mm_dd_yyyy: string | null;
}
