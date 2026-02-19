/** Database table types matching Supabase schema */

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface DatabaseUser {
  id: string;
  email: string;
  full_name: string;
  university: string | null;
  avatar_url: string | null;
  phone: string | null;
  rating: number;
  stripe_customer_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface DatabaseListing {
  id: string;
  seller_id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  condition: string;
  images: string[];
  status: string;
  location: string | null;
  payment_methods: string[];
  view_count: number;
  created_at: string;
  updated_at: string;
}

export interface DatabaseMessage {
  id: string;
  listing_id: string | null;
  sender_id: string;
  receiver_id: string;
  content: string;
  is_read: boolean;
  created_at: string;
}

export interface DatabaseTransaction {
  id: string;
  listing_id: string;
  buyer_id: string;
  seller_id: string;
  amount: number;
  payment_method: string;
  status: string;
  stripe_payment_id: string | null;
  completed_at: string | null;
  created_at: string;
}

export interface DatabaseReview {
  id: string;
  transaction_id: string;
  reviewer_id: string;
  reviewed_user_id: string;
  rating: number;
  comment: string | null;
  created_at: string;
}

export interface DatabaseFavorite {
  id: string;
  user_id: string;
  listing_id: string;
  created_at: string;
}

/** Join types */
export interface ListingWithSeller extends DatabaseListing {
  seller?: DatabaseUser;
}

export interface MessageWithSender extends DatabaseMessage {
  sender?: DatabaseUser;
}

export interface TransactionWithListing extends DatabaseTransaction {
  listing?: DatabaseListing;
}
