"use client";

import { Input } from "@/components/ui/Input";
import type { ListingFilters as ListingFiltersType } from "@/types/listing";

const CATEGORIES = ["Textbooks", "Tech", "Clothing", "Hobby", "Furniture", "Other"];
const CONDITIONS = ["New", "Like new", "Good", "Fair", "Used"];

interface ListingFiltersProps {
  filters: ListingFiltersType;
  onChange: (f: ListingFiltersType) => void;
}

export function ListingFilters({ filters, onChange }: ListingFiltersProps) {
  return (
    <aside className="w-64 shrink-0 space-y-4 p-4 bg-white rounded-xl border border-gray-200">
      <h3 className="font-semibold">Filters</h3>
      <Input
        placeholder="Search..."
        value={filters.search ?? ""}
        onChange={(e) => onChange({ ...filters, search: e.target.value || undefined })}
      />
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
        <select
          value={filters.category ?? ""}
          onChange={(e) => onChange({ ...filters, category: e.target.value || undefined })}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus-ring"
        >
          <option value="">All</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Condition</label>
        <select
          value={filters.condition ?? ""}
          onChange={(e) => onChange({ ...filters, condition: e.target.value || undefined })}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus-ring"
        >
          <option value="">All</option>
          {CONDITIONS.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>
      <Input
        type="number"
        placeholder="Min price"
        value={filters.minPrice != null ? String(filters.minPrice) : ""}
        onChange={(e) => onChange({ ...filters, minPrice: e.target.value ? Number(e.target.value) : undefined })}
      />
      <Input
        type="number"
        placeholder="Max price"
        value={filters.maxPrice != null ? String(filters.maxPrice) : ""}
        onChange={(e) => onChange({ ...filters, maxPrice: e.target.value ? Number(e.target.value) : undefined })}
      />
    </aside>
  );
}
