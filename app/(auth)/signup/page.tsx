import { SignupForm } from "@/components/auth/SignupForm";

export default function SignupPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 py-12">
      <h1 className="text-2xl font-bold mb-6">Create your account</h1>
      <SignupForm />
    </div>
  );
}
