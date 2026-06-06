import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import apiClient from "../../network/apiClient";
import type { PatientStats } from "../../types/stats";
import DashboardCharts, { StatTiles } from "../../components/charts/DashboardCharts";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";

export default function PatientOverviewPage() {
  const { t } = useTranslation();
  const [stats, setStats] = useState<PatientStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient
      .get<PatientStats>("/api/stats/patient")
      .then((res) => setStats(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;
  if (!stats) return null;

  return (
    <>
      <h4 className="fw-bold mb-4">{t("dashboard.overview")}</h4>
      <StatTiles items={[{ label: t("dashboard.statEnrolled"), value: stats.totals.enrolled }]} />
      <DashboardCharts
        lineData={stats.enrollmentsByMonth}
        lineTitle={t("dashboard.chartMyEnrollments")}
        barData={stats.doctorsByCategory}
        barTitle={t("dashboard.chartMyCategories")}
      />
    </>
  );
}
