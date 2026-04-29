import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { CreateListingForm } from "@/components/listings/CreateListingForm";
import { ListingHelpButton } from "@/components/listings/ListingHelpModal";

export default function NewListingPage() {
  return (
    <ProtectedRoute>
      <div className="p-6 max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Create a listing</h1>
          <ListingHelpButton />
        </div>
        <CreateListingForm />
      </div>
    </ProtectedRoute>
  );
}
