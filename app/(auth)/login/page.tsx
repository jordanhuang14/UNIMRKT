import { Suspense } from "react";
import { LoginForm } from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 py-12">
      <h1 className="text-2xl font-bold mb-6">Sign in to UNIMRKT</h1>
      <Suspense fallback={<div className="w-full max-w-sm h-64" aria-hidden />}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
