"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ImageUploader } from "./ImageUploader";
import { validatePrice, validateImages } from "@/lib/utils/validation";
import toast from "react-hot-toast";

const CATEGORIES = ["Textbooks", "Tech", "Clothing", "Hobby", "Furniture", "Other"];
const CONDITIONS = ["New", "Like new", "Good", "Fair", "Used"];

export function CreateListingForm() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const priceNum = parseFloat(price);
    if (!validatePrice(priceNum)) {
      toast.error("Please enter a valid price.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/listings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          price: priceNum,
          category: category || CATEGORIES[0],
          condition: condition || CONDITIONS[0],
          images,
          location: location || undefined,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Failed to create listing");
      }
      const data = await res.json();
      toast.success("Listing created!");
      router.push(`/listings/${data.id}`);
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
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
        Create listing
      </Button>
    </form>
  );
}
