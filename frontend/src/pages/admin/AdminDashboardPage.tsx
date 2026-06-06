import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import apiClient from "../../network/apiClient";
import type { AdminStats } from "../../types/stats";
import DashboardCharts, { StatTiles } from "../../components/charts/DashboardCharts";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";
import { formatMoney } from "../../utils/formatPrice";
import { Link } from "react-router-dom";

export default function AdminDashboardPage() {
  const { t } = useTranslation();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient
      .get<AdminStats>("/api/stats/admin")
      .then((res) => setStats(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;
  if (!stats) return null;

  return (
    <>
      <h4 className="fw-bold mb-4">{t("dashboard.overview")}</h4>
      <StatTiles
        items={[
          { label: t("dashboard.statUsers"), value: stats.totals.users },
          { label: t("dashboard.statDoctors"), value: stats.totals.doctors },
          { label: t("dashboard.statPublished"), value: stats.totals.published },
          { label: t("dashboard.statEnrollments"), value: stats.totals.enrollments },
          {
            label: t("payments.totalRevenue"),
            value: formatMoney(stats.totals.totalPayments ?? 0),
          },
        ]}
      />
      <p className="mb-3">
        <Link to="/admin/payments" className="btn btn-outline-primary btn-sm">
          {t("payments.viewAll")}
        </Link>
      </p>
      <DashboardCharts
        pieData={stats.usersByRole}
        pieTitle={t("dashboard.chartUsersByRole")}
        barData={stats.doctorsByCategory}
        barTitle={t("dashboard.chartDoctorsByCategory")}
        lineData={stats.paymentsByMonth?.length ? stats.paymentsByMonth : stats.enrollmentsByMonth}
        lineTitle={
          stats.paymentsByMonth?.length
            ? t("payments.revenueTrend")
            : t("dashboard.chartEnrollmentsTrend")
        }
        secondBarData={stats.publishedStatus}
        secondBarTitle={t("dashboard.chartPublishStatus")}
      />
    </>
  );
}
