import { Table, Badge, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import apiClient, { getErrorMessage } from "../../network/apiClient";
import type { PaymentRecord } from "../../types/payment";
import { formatMoney } from "../../utils/formatPrice";

interface Props {
  payments: PaymentRecord[];
  showPatient?: boolean;
  showDoctorLink?: boolean;
}

function doctorTitle(p: PaymentRecord): string {
  return (p.doctor && typeof p.doctor === "object") ? (p.doctor.title || p.doctor.name || "—") : "—";
}

function doctorId(p: PaymentRecord): string | null {
  return (p.doctor && typeof p.doctor === "object") ? (p.doctor._id || null) : null;
}

function patientName(p: PaymentRecord): string {
  return (p.patient && typeof p.patient === "object") ? (p.patient.name || "—") : "—";
}

function patientEmail(p: PaymentRecord): string {
  return (p.patient && typeof p.patient === "object") ? (p.patient.email || "") : "";
}

function statusVariant(status: string): string {
  if (status === "completed") return "success";
  if (status === "free") return "info";
  if (status === "refunded") return "warning";
  if (status === "cancelled") return "danger";
  return "secondary";
}

export default function PaymentsTable({
  payments,
  showPatient = false,
  showDoctorLink = true,
}: Props) {
  const { t, i18n } = useTranslation();
  const locale = i18n.language;

  const handleCancel = async (paymentId: string) => {
    if (!confirm("هل أنت متأكد من إلغاء الموعد؟ سيتم تطبيق سياسة الاسترداد الخاصة بالمنصة.")) return;
    try {
      await apiClient.patch(`/api/payments/cancel/${paymentId}`); 
      toast.success("تم إلغاء الموعد بنجاح");
      window.location.reload(); 
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  if (!payments.length) {
    return <p className="text-muted mb-0">{t("payments.empty")}</p>;
  }

  return (
    <Table responsive hover className="dashboard-table mb-0">
      <thead>
        <tr>
          <th>{t("payments.date")}</th>
          {showPatient && <th>{t("payments.patient")}</th>}
          <th>{t("payments.doctor")}</th>
          <th>{t("payments.amount")}</th>
          <th>{t("payments.status")}</th>
          <th>إجراءات</th>
        </tr>
      </thead>
      <tbody>
        {payments.map((p) => {
          const did = doctorId(p);
          return (
            <tr key={p._id}>
              <td className="small">
                {new Date(p.paidAt).toLocaleDateString(locale === "ar" ? "ar-EG" : "en-US")}
              </td>
              {showPatient && (
                <td>
                  <div className="fw-medium">{patientName(p)}</div>
                  <div className="small text-muted">{patientEmail(p)}</div>
                </td>
              )}
              <td>
                {showDoctorLink && did ? (
                  <Link to={`/doctors/${did}`}>{doctorTitle(p)}</Link>
                ) : (
                  doctorTitle(p)
                )}
              </td>
              <td className="fw-semibold">{formatMoney(p.amount, locale)}</td>
              <td>
                <Badge bg={statusVariant(p.status)} className="text-capitalize">
                  {t(`payments.statuses.${p.status}`)}
                </Badge>
              </td>
              <td>
                {p.status === "completed" && (
                  <Button 
                    size="sm" 
                    variant="outline-danger" 
                    onClick={() => handleCancel(p._id)}
                  >
                    إلغاء
                  </Button>
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </Table>
  );
}