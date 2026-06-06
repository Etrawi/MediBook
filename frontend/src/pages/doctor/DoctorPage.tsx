import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Table } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { fetchDoctors } from "../../slices/doctors/doctorsSlice";
import PageHeader from "../../components/PageHeader/PageHeader";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";
import DoctorTitleLink from "../../components/DoctorTitleLink/DoctorTitleLink";

export default function ProfessorDoctorsPage() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { items, loading } = useAppSelector((s) => s.doctors);

  useEffect(() => {
    dispatch(fetchDoctors({ mine: true }));
  }, [dispatch]);

  return (
    <>
      <PageHeader
        title={t("dashboard.manageDoctors")}
        action={
          <Link to="/professor/doctors/new" className="btn btn-primary">
            {t("dashboard.newDoctor")}
          </Link>
        }
      />
      {loading ? (
        <LoadingSpinner />
      ) : (
        <Table responsive hover className="dashboard-table">
          <thead>
            <tr>
              <th>{t("dashboard.doctorTitle")}</th>
              <th>{t("doctors.category")}</th>
              <th>{t("dashboard.published")}</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center text-muted py-4">
                  {t("dashboard.noDoctorsYet")}
                </td>
              </tr>
            ) : (
              items.map((c) => (
                <tr key={c._id}>
                  <td>
                    <DoctorTitleLink doctorId={c._id} title={c.title} />
                  </td>
                  <td className="text-capitalize">{c.category}</td>
                  <td>{c.isPublished ? t("common.yes") : t("common.no")}</td>
                  <td>
                    <Link
                      to={`/professor/doctors/${c._id}/edit`}
                      className="btn btn-outline-primary btn-sm"
                    >
                      {t("dashboard.edit")}
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      )}
    </>
  );
}
