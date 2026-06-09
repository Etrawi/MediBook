export interface ChartPoint {
  name: string;
  value: number;
}

export interface AdminStats {
  totals: {
    users: number;
    doctors: number;
    published: number;
    enrollments: number;
    totalPayments: number;
    paymentCount: number;
  };
  usersByRole: ChartPoint[];
  doctorsByCategory: ChartPoint[];
  publishedStatus: ChartPoint[];
  enrollmentsByMonth: ChartPoint[];
  paymentsByMonth: ChartPoint[];
}

export interface ProfessorStats {
  totals: {
    doctors: number;
    published: number;
    enrollments: number;
    earnings: number;
  };
  doctorsByCategory: ChartPoint[];
  publishedStatus: ChartPoint[];
  enrollmentsByMonth: ChartPoint[];
  enrollmentsByDoctor: ChartPoint[];
}

export interface PatientStats {
  totals: {
    enrolled: number;
  };
  enrollmentsByMonth: ChartPoint[];
  doctorsByCategory: ChartPoint[];
}
