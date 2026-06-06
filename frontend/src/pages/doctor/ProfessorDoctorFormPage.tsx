import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { fetchAuthors } from "../../slices/authors/authorsSlice";
import { fetchDoctorById } from "../../slices/doctors/doctorsSlice";
import DoctorForm from "../../features/doctors/DoctorForm";
import PageHeader from "../../components/PageHeader/PageHeader";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";

export default function ProfessorDoctorFormPage() {
  const { id } = useParams();
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { items: authors, loading: authorsLoading } = useAppSelector((s) => s.authors);
  const { selected } = useAppSelector((s) => s.doctors);
  const isEdit = Boolean(id);

  useEffect(() => {
    dispatch(fetchAuthors());
    if (id) dispatch(fetchDoctorById(id));
  }, [dispatch, id]);

  if (authorsLoading) return <LoadingSpinner />;

  return (
    <>
      <PageHeader title={isEdit ? t("dashboard.editDoctor") : t("dashboard.newDoctor")} />
      <DoctorForm
        doctor={isEdit ? selected || undefined : undefined}
        authors={authors}
        redirectTo="/professor/doctors"
      />
    </>
  );
}
