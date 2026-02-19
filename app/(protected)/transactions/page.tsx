import { TransactionCard } from "@/components/payments/TransactionCard";

export default function TransactionsPage() {
  return (
    <div className="p-6 max-w-4xl">
      <h1 className="text-2xl font-bold mb-6">Transactions</h1>
      <p className="text-gray-600 mb-6">Your purchase and sale history.</p>
      <div className="space-y-4">
        {/* Transactions list will be populated from API */}
      </div>
    </div>
  );
}
