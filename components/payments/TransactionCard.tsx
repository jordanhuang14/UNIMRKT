"use client";

import type { Transaction } from "@/types/transaction";
import { formatPrice, formatDate } from "@/lib/utils/formatting";
import { Badge } from "@/components/ui/Badge";

interface TransactionCardProps {
  transaction: Transaction;
}

export function TransactionCard({ transaction }: TransactionCardProps) {
  return (
    <div className="p-4 bg-white rounded-xl border border-gray-200 flex items-center justify-between">
      <div>
        <p className="font-medium">{formatPrice(transaction.amount)}</p>
        <p className="text-sm text-gray-500">{formatDate(transaction.created_at)}</p>
      </div>
      <Badge variant={transaction.status === "completed" ? "success" : "default"}>
        {transaction.status}
      </Badge>
    </div>
  );
}
