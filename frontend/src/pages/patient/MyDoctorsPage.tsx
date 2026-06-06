import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { fetchMyDoctors } from "../../slices/enrollments/enrollmentsSlice";
import DoctorGrid from "../../features/doctors/DoctorGrid";
import PageHeader from "../../components/PageHeader/PageHeader";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";

export default function MyDoctorsPage() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { items, loading } = useAppSelector((s) => s.enrollments);

  useEffect(() => {
    dispatch(fetchMyDoctors());
  }, [dispatch]);

  const doctors = items.map((i) => i.doctor).filter(Boolean);

  return (
    <>
      <PageHeader title={t("nav.myDoctors")} />
      {loading ? (
        <LoadingSpinner />
      ) : (
        <DoctorGrid doctors={doctors} emptyMessage={t("dashboard.noEnrolled")} />
      )}
    </>
  );
}
