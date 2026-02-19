import type { DatabaseListing } from "./database";

export type Listing = DatabaseListing;

export interface CreateListingInput {
  title: string;
  description: string;
  price: number;
  category: string;
  condition: string;
  images?: string[];
  location?: string;
  payment_methods?: string[];
}

export interface UpdateListingInput {
  title?: string;
  description?: string;
  price?: number;
  category?: string;
  condition?: string;
  images?: string[];
  status?: string;
  location?: string;
  payment_methods?: string[];
}

export interface ListingFilters {
  category?: string;
  condition?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  status?: string;
  sellerId?: string;
}
