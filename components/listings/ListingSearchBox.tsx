"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Search, Tag, X } from "lucide-react";
import { useListingSuggestions } from "@/lib/hooks/useListingSuggestions";
import { formatPrice } from "@/lib/utils/formatting";
import type { Listing } from "@/types/listing";

const CATEGORIES = ["Textbooks", "Tech", "Clothing", "Hobby", "Furniture", "Other"];

interface ListingSearchBoxProps {
  variant?: "dark" | "light";
  initialValue?: string;
  placeholder?: string;
  className?: string;
  size?: "md" | "lg";
}

type Item =
  | { type: "category"; value: string }
  | { type: "listing"; value: Listing };

export function ListingSearchBox({
  variant = "light",
  initialValue = "",
  placeholder = "Search listings...",
  className = "",
  size = "md",
}: ListingSearchBoxProps) {
  const router = useRouter();
  const [value, setValue] = useState(initialValue);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { results, loading, query: debouncedQuery } = useListingSuggestions(value);

  const trimmed = value.trim();
  const matchingCategories =
    trimmed.length >= 1
      ? CATEGORIES.filter((c) =>
          c.toLowerCase().includes(trimmed.toLowerCase())
        ).slice(0, 3)
      : [];

  const items: Item[] = [
    ...matchingCategories.map((c) => ({ type: "category" as const, value: c })),
    ...results.map((r) => ({ type: "listing" as const, value: r })),
  ];

  const showEmpty =
    open &&
    trimmed.length >= 2 &&
    !loading &&
    debouncedQuery.length >= 2 &&
    items.length === 0;

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setActiveIndex(-1);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  useEffect(() => {
    setActiveIndex(-1);
  }, [debouncedQuery]);

  const goToItem = (item: Item) => {
    setOpen(false);
    setActiveIndex(-1);
    if (item.type === "listing") {
      router.push(`/listings/${item.value.id}`);
    } else {
      router.push(`/listings?category=${encodeURIComponent(item.value)}`);
    }
  };

  const submitSearch = () => {
    if (!trimmed) return;
    setOpen(false);
    setActiveIndex(-1);
    router.push(`/listings?search=${encodeURIComponent(trimmed)}`);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeIndex >= 0 && items[activeIndex]) {
      goToItem(items[activeIndex]);
      return;
    }
    submitSearch();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) setOpen(true);
      if (items.length > 0) {
        setActiveIndex((i) => (i + 1) % items.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (items.length > 0) {
        setActiveIndex((i) => (i <= 0 ? items.length - 1 : i - 1));
      }
    } else if (e.key === "Escape") {
      setOpen(false);
      setActiveIndex(-1);
      inputRef.current?.blur();
    }
  };

  const isDark = variant === "dark";
  const inputBase =
    "w-full font-space font-medium rounded-lg pl-10 pr-10 transition-all focus:outline-none focus:ring-2";
  const inputSize = size === "lg" ? "py-3 text-base" : "py-2 text-sm";
  const inputTheme = isDark
    ? "bg-white/10 text-white placeholder:text-white/60 border border-white/20 focus:ring-white/40 focus:border-white/40"
    : "bg-white text-gray-900 placeholder:text-gray-400 border border-gray-200 shadow-sm focus:ring-indigo-300 focus:border-indigo-300";

  const iconColor = isDark ? "text-white/60" : "text-gray-400";

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <form onSubmit={onSubmit} role="search">
        <div className="relative">
          <Search
            className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${iconColor} pointer-events-none`}
            aria-hidden
          />
          <input
            ref={inputRef}
            type="search"
            placeholder={placeholder}
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              if (!open) setOpen(true);
            }}
            onFocus={() => {
              if (trimmed.length >= 1) setOpen(true);
            }}
            onKeyDown={onKeyDown}
            className={`${inputBase} ${inputSize} ${inputTheme}`}
            role="combobox"
            aria-expanded={open}
            aria-controls="listing-search-suggestions"
            aria-autocomplete="list"
            aria-activedescendant={
              activeIndex >= 0 ? `listing-search-item-${activeIndex}` : undefined
            }
            autoComplete="off"
          />
          {value && (
            <button
              type="button"
              onClick={() => {
                setValue("");
                setOpen(false);
                setActiveIndex(-1);
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className={`absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded-full ${iconColor} hover:opacity-100`}
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </form>

      {open && trimmed.length >= 1 && (
        <div
          id="listing-search-suggestions"
          role="listbox"
          className="absolute left-0 right-0 mt-2 z-50 bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden max-h-[28rem] overflow-y-auto"
        >
          {matchingCategories.length > 0 && (
            <div className="py-1.5">
              <div className="px-4 pt-2 pb-1 text-[11px] font-space uppercase tracking-[0.2em] text-gray-500">
                Categories
              </div>
              {matchingCategories.map((cat) => {
                const idx = items.findIndex(
                  (i) => i.type === "category" && i.value === cat
                );
                const active = idx === activeIndex;
                return (
                  <button
                    key={`cat-${cat}`}
                    id={`listing-search-item-${idx}`}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() =>
                      goToItem({ type: "category", value: cat })
                    }
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition ${
                      active ? "bg-gray-100" : "hover:bg-gray-50"
                    }`}
                  >
                    <Tag className="w-4 h-4 text-gray-500 shrink-0" />
                    <span className="font-space text-sm text-gray-900">
                      Browse <strong className="font-semibold">{cat}</strong>
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {(loading || results.length > 0) && (
            <div className="py-1.5 border-t border-gray-100">
              <div className="px-4 pt-2 pb-1 text-[11px] font-space uppercase tracking-[0.2em] text-gray-500">
                Listings
              </div>
              {loading && results.length === 0 ? (
                <div className="px-4 py-3 text-sm text-gray-500">Searching…</div>
              ) : (
                results.map((listing) => {
                  const idx = items.findIndex(
                    (i) => i.type === "listing" && i.value.id === listing.id
                  );
                  const active = idx === activeIndex;
                  const img = listing.images?.[0];
                  return (
                    <button
                      key={listing.id}
                      id={`listing-search-item-${idx}`}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() =>
                        goToItem({ type: "listing", value: listing })
                      }
                      className={`w-full flex items-center gap-3 px-4 py-2 text-left transition ${
                        active ? "bg-gray-100" : "hover:bg-gray-50"
                      }`}
                    >
                      <div className="relative w-10 h-10 shrink-0 rounded-md bg-gray-100 overflow-hidden">
                        {img ? (
                          <Image
                            src={img}
                            alt=""
                            fill
                            sizes="40px"
                            className="object-cover"
                            unoptimized={img.startsWith("http")}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[10px] text-gray-400">
                            No img
                          </div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-space text-sm font-medium text-gray-900 truncate">
                          {listing.title}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                          {listing.category} • {listing.condition}
                        </p>
                      </div>
                      <span className="font-clash text-sm font-bold text-brand-black tabular-nums shrink-0">
                        {formatPrice(listing.price)}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          )}

          {showEmpty && (
            <div className="px-4 py-6 text-center">
              <p className="font-space text-sm text-gray-700">
                No results for{" "}
                <span className="font-semibold text-brand-black">
                  &ldquo;{trimmed}&rdquo;
                </span>
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Try a different keyword or category.
              </p>
            </div>
          )}

          {trimmed.length >= 2 && (
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={submitSearch}
              className="w-full flex items-center gap-2 px-4 py-3 bg-gray-50 hover:bg-gray-100 border-t border-gray-100 text-sm font-space font-medium text-gray-700 transition"
            >
              <Search className="w-4 h-4" />
              See all results for{" "}
              <span className="font-semibold text-brand-black">
                &ldquo;{trimmed}&rdquo;
              </span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
