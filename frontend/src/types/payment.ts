export type PaymentStatus = "completed" | "refunded" | "free";

export interface PaymentDoctor {
  _id: string;
  title?: string;
  name?: string;
  category?: string;
  price?: number;
}

export interface PaymentPatient {
  _id: string;
  name: string;
  email: string;
  role?: string;
}

export interface PaymentRecord {
  _id: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  paidAt: string;
  stripeSessionId?: string;
  patient: PaymentPatient | string;
  doctor: PaymentDoctor | string;
}

export interface AdminPaymentsResponse {
  payments: PaymentRecord[];
  summary: {
    count: number;
    totalAmount: number;
    paidRevenue: number;
    freeCount: number;
    refundedCount: number;
  };
}