"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { PaymentMethodSelector } from "./PaymentMethodSelector";

interface CheckoutFormProps {
  amount: number;
  listingId: string;
  onSuccess?: () => void;
}

export function CheckoutForm({ amount, listingId, onSuccess }: CheckoutFormProps) {
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<string>("card");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/payments/create-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, listingId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to create payment");
      onSuccess?.();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <PaymentMethodSelector value={paymentMethod} onChange={setPaymentMethod} />
      <Button type="submit" loading={loading}>
        Pay
      </Button>
    </form>
  );
}
