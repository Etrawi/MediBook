import { Table, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import type { PaymentRecord } from "../../types/payment";
import { formatMoney } from "../../utils/formatPrice";

interface Props {
  payments: PaymentRecord[];
  showPatient?: boolean;
  showDoctorLink?: boolean;
}

function doctorTitle(p: PaymentRecord): string {
  return typeof p.doctor === "object" ? p.doctor.name : "—";
}

function doctorId(p: PaymentRecord): string | null {
  return typeof p.doctor === "object" ? p.doctor._id : null;
}

function patientName(p: PaymentRecord): string {
  return typeof p.patient === "object" ? p.patient.name : "—";
}

function patientEmail(p: PaymentRecord): string {
  return typeof p.patient === "object" ? p.patient.email : "";
}

function statusVariant(status: string): string {
  if (status === "completed") return "success";
  if (status === "free") return "info";
  if (status === "refunded") return "warning";
  return "secondary";
}

export default function PaymentsTable({
  payments,
  showPatient = false,
  showDoctorLink = true,
}: Props) {
  const { t, i18n } = useTranslation();
  const locale = i18n.language;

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
            </tr>
          );
        })}
      </tbody>
    </Table>
  );
}
