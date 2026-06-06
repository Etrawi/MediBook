import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import apiClient from "../../network/apiClient";
import type { ProfessorStats } from "../../types/stats";
import DashboardCharts, { StatTiles } from "../../components/charts/DashboardCharts";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";

export default function ProfessorOverviewPage() {
  const { t } = useTranslation();
  const [stats, setStats] = useState<ProfessorStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient
      .get<ProfessorStats>("/api/stats/professor")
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
          { label: t("dashboard.statDoctors"), value: stats.totals.doctors },
          { label: t("dashboard.statPublished"), value: stats.totals.published },
          { label: t("dashboard.statEnrollments"), value: stats.totals.enrollments },
        ]}
      />
      <DashboardCharts
        pieData={stats.publishedStatus}
        pieTitle={t("dashboard.chartPublishStatus")}
        barData={stats.doctorsByCategory}
        barTitle={t("dashboard.chartDoctorsByCategory")}
        lineData={stats.enrollmentsByMonth}
        lineTitle={t("dashboard.chartEnrollmentsTrend")}
        secondBarData={stats.enrollmentsByDoctor}
        secondBarTitle={t("dashboard.chartTopDoctors")}
      />
    </>
  );
}
