"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ImageUploader } from "./ImageUploader";
import { validatePrice } from "@/lib/utils/validation";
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

  function validateForm(): string[] {
    const missing: string[] = [];
    if (!title.trim()) missing.push("Title");
    if (!description.trim()) missing.push("Description");
    if (!price.trim()) missing.push("Price");
    if (!category) missing.push("Category");
    if (!condition) missing.push("Condition");
    if (!location.trim()) missing.push("Location");
    if (images.length === 0) missing.push("At least one photo");
    return missing;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    
    const missingFields = validateForm();
    if (missingFields.length > 0) {
      toast.error(`Please fill out: ${missingFields.join(", ")}`);
      return;
    }
    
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

  const gradientBorderClass = "rounded-[8px] p-[2px] bg-gradient-to-r from-indigo-500 via-purple-500 to-rose-500";
  const innerInputClass = "w-full px-4 py-2 rounded-[6px] bg-white focus:outline-none";

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
        <div className={gradientBorderClass}>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What are you selling?"
            className={innerInputClass}
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <div className={gradientBorderClass}>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            placeholder="Describe your item (condition details, why you're selling, etc.)"
            className={`${innerInputClass} resize-none`}
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
        <div className={gradientBorderClass}>
          <input
            type="number"
            step="0.01"
            min="0"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="0.00"
            className={innerInputClass}
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
        <div className={gradientBorderClass}>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={innerInputClass}
          >
            <option value="">Select a category</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Condition</label>
        <div className={gradientBorderClass}>
          <select
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            className={innerInputClass}
          >
            <option value="">Select condition</option>
            {CONDITIONS.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
        <div className={gradientBorderClass}>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Where can buyers pick this up?"
            className={innerInputClass}
          />
        </div>
      </div>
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
