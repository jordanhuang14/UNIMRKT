import type { DatabaseTransaction } from "./database";

export type Transaction = DatabaseTransaction;

export enum TransactionStatus {
  Pending = "pending",
  Completed = "completed",
  Failed = "failed",
  Refunded = "refunded",
  Cancelled = "cancelled",
}

export interface PaymentIntent {
  clientSecret: string;
  paymentIntentId: string;
}
