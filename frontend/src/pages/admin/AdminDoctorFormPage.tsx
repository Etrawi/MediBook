import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { fetchAuthors } from "../../slices/authors/authorsSlice";
import { fetchDoctorById } from "../../slices/doctors/doctorsSlice";
import DoctorForm from "../../features/doctors/DoctorForm";
import PageHeader from "../../components/PageHeader/PageHeader";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";

export default function AdminDoctorFormPage() {
  const { id } = useParams();
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { items: authors, loading } = useAppSelector((s) => s.authors);
  const { selected } = useAppSelector((s) => s.doctors);

  useEffect(() => {
    dispatch(fetchAuthors());
    if (id) dispatch(fetchDoctorById(id));
  }, [dispatch, id]);

  if (loading) return <LoadingSpinner />;

  return (
    <>
      <PageHeader title={id ? t("dashboard.editDoctor") : t("dashboard.newDoctor")} />
      <DoctorForm doctor={id ? selected || undefined : undefined} authors={authors} redirectTo="/admin/doctors" />
    </>
  );
}
