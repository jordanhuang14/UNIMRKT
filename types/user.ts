import type { DatabaseUser } from "./database";

export type User = DatabaseUser;

export interface UserProfile extends DatabaseUser {
  // Extend with computed or joined fields if needed
}

export interface PublicProfile {
  id: string;
  full_name: string;
  avatar_url: string | null;
  university: string | null;
  rating: number;
  created_at: string;
}
