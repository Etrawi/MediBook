/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button, Form, Table, Badge } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { fetchDoctors, deleteDoctor, setDoctorPublished } from "../../slices/doctors/doctorsSlice";
import PageHeader from "../../components/PageHeader/PageHeader";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";
import DoctorTitleLink from "../../components/DoctorTitleLink/DoctorTitleLink";

import { ALL_SPECIALTIES } from "../../utils/specialties";

export default function AdminDoctorsPage() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { items, loading } = useAppSelector((s: any) => s.doctors);
  const [category, setCategory] = useState("");
  const [publishingId, setPublishingId] = useState<string | null>(null);

  useEffect(() => {
    dispatch(fetchDoctors({ all: true }));
  }, [dispatch]);

  const handleDelete = async (id: string) => {
    if (!confirm(t("dashboard.confirmDeleteDoctor"))) return;
    await dispatch(deleteDoctor(id));
    toast.success(t("dashboard.deleted"));
  };

  const handleTogglePublish = async (id: string, isPublished: boolean) => {
    setPublishingId(id);
    try {
      await dispatch(setDoctorPublished({ id, isPublished: !isPublished })).unwrap();
      toast.success(
        !isPublished ? t("dashboard.doctorPublished") : t("dashboard.doctorUnpublished"),
      );
    } catch {
      toast.error(t("dashboard.publishFailed"));
    } finally {
      setPublishingId(null);
    }
  };

  const filtered = useMemo(() => {
    if (!category) return items;
    return items.filter((c: any) => c.category === category);
  }, [items, category]);

  return (
    <>
      <PageHeader
        title={t("dashboard.manageDoctors")}
        action={
          <Link to="/admin/doctors/new" className="btn btn-primary">
            {t("dashboard.newDoctor")}
          </Link>
        }
      />
      <div className="filter-bar d-flex flex-wrap align-items-center gap-3 mb-3">
        <Form.Label className="mb-0 fw-medium">{t("dashboard.filterByCategory")}</Form.Label>
        <Form.Select
          className="w-auto"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {ALL_SPECIALTIES.map((spec) => (
            <option key={spec.id || "all"} value={spec.id}>
              {spec.label}
            </option>
          ))}
        </Form.Select>
        <span className="text-muted small">
          {filtered.length} / {items.length}
        </span>
      </div>
      {loading ? (
        <LoadingSpinner />
      ) : (
        <Table responsive hover>
          <thead>
            <tr>
              <th>{t("dashboard.doctorTitle")}</th>
              <th>{t("doctors.category")}</th>
              <th>{t("dashboard.published")}</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center text-muted py-4">
                  {t("dashboard.noDoctorsMatch")}
                </td>
              </tr>
            ) : (
              filtered.map((c: any) => (
                <tr key={c._id}>
                  <td>
                    <DoctorTitleLink doctorId={c._id} title={c.title} />
                  </td>
                  <td className="text-capitalize">{c.category}</td>
                  <td>
                    <Badge bg={c.isPublished ? "success" : "secondary"}>
                      {c.isPublished ? t("dashboard.publishedYes") : t("dashboard.publishedNo")}
                    </Badge>
                  </td>
                  <td className="text-nowrap">
                    <Button
                      size="sm"
                      variant={c.isPublished ? "outline-warning" : "outline-success"}
                      className="me-1"
                      disabled={publishingId === c._id}
                      onClick={() => handleTogglePublish(c._id, c.isPublished)}
                    >
                      {c.isPublished ? t("dashboard.unpublish") : t("dashboard.publish")}
                    </Button>
                    <Link
                      to={`/admin/doctors/${c._id}/edit`}
                      className="btn btn-outline-primary btn-sm me-1"
                    >
                      {t("dashboard.edit")}
                    </Link>
                    <Button size="sm" variant="outline-danger" onClick={() => handleDelete(c._id)}>
                      {t("dashboard.delete")}
                    </Button>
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