import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { CreateListingForm } from "@/components/listings/CreateListingForm";

export default function NewListingPage() {
  return (
    <ProtectedRoute>
      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Create a listing</h1>
        <CreateListingForm />
      </div>
    </ProtectedRoute>
  );
}
