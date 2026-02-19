"use client";

interface PaymentMethodSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

const methods = [
  { id: "card", label: "Credit / Debit card" },
  { id: "cash", label: "Cash (in person)" },
];

export function PaymentMethodSelector({ value, onChange }: PaymentMethodSelectorProps) {
  return (
    <div className="space-y-2">
      <p className="font-medium text-gray-700">Payment method</p>
      <div className="space-y-2">
        {methods.map((m) => (
          <label key={m.id} className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="paymentMethod"
              value={m.id}
              checked={value === m.id}
              onChange={() => onChange(m.id)}
              className="focus-ring"
            />
            <span>{m.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
