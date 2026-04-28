import { Suspense } from "react";
import { ListingsClient } from "./ListingsClient";

export default function ListingsPage() {
  return (
    <Suspense
      fallback={
        <div className="p-6 max-w-7xl mx-auto">
          <h1 className="font-clash text-3xl md:text-4xl font-bold tracking-tight text-brand-black mb-4">
            Browse listings
          </h1>
        </div>
      }
    >
      <ListingsClient />
    </Suspense>
  );
}
