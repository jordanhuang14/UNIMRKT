import { create } from "zustand";
import type { ListingFilters } from "@/types/listing";

interface ListingState {
  filters: ListingFilters;
  setFilters: (f: ListingFilters) => void;
}

export const useListingStore = create<ListingState>((set) => ({
  filters: {},
  setFilters: (filters) => set({ filters }),
}));
