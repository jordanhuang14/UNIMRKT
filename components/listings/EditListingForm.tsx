"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ImageUploader } from "./ImageUploader";
import type { Listing } from "@/types/listing";

const CATEGORIES = ["Textbooks", "Tech", "Clothing", "Hobby", "Furniture", "Other"];
const CONDITIONS = ["New", "Like new", "Good", "Fair", "Used"];

interface EditListingFormProps {
  listingId: string;
  initialData?: Listing | null;
}

export function EditListingForm({ listingId, initialData }: EditListingFormProps) {
  const router = useRouter();
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [description, setDescription] = useState(initialData?.description ?? "");
  const [price, setPrice] = useState(initialData?.price?.toString() ?? "");
  const [category, setCategory] = useState(initialData?.category ?? "");
  const [condition, setCondition] = useState(initialData?.condition ?? "");
  const [images, setImages] = useState<string[]>(initialData?.images ?? []);
  const [location, setLocation] = useState(initialData?.location ?? "");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setDescription(initialData.description);
      setPrice(initialData.price.toString());
      setCategory(initialData.category);
      setCondition(initialData.condition);
      setImages(initialData.images ?? []);
      setLocation(initialData.location ?? "");
    }
  }, [initialData]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const priceNum = parseFloat(price);
    setLoading(true);
    try {
      const res = await fetch(`/api/listings/${listingId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          price: priceNum,
          category,
          condition,
          images,
          location: location || undefined,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Failed to update listing");
      }
      router.push(`/listings/${listingId}`);
      router.refresh();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      <Input label="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus-ring"
        />
      </div>
      <Input
        type="number"
        step="0.01"
        min="0"
        label="Price ($)"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        required
      />
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus-ring"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Condition</label>
        <select
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus-ring"
        >
          {CONDITIONS.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>
      <Input label="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Photos</label>
        <ImageUploader value={images} onChange={setImages} />
      </div>
      <Button type="submit" loading={loading}>
        Save changes
      </Button>
    </form>
  );
}
