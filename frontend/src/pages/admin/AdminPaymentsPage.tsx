import { useEffect, useState } from "react";
import { Card, Col, Row } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import apiClient from "../../network/apiClient";
import type { AdminPaymentsResponse } from "../../types/payment";
import PageHeader from "../../components/PageHeader/PageHeader";
import PaymentsTable from "../../components/PaymentsTable/PaymentsTable";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";
import { formatMoney } from "../../utils/formatPrice";

export default function AdminPaymentsPage() {
  const { t, i18n } = useTranslation();
  const [data, setData] = useState<AdminPaymentsResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient
      .get<AdminPaymentsResponse>("/api/payments/admin")
      .then((res) => setData(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;
  if (!data) return null;

  const { summary, payments } = data;

  return (
    <>
      <PageHeader title={t("payments.adminTitle")} />
      <Row className="g-3 mb-4">
        <Col md={3} sm={6}>
          <Card className="border-0 shadow-sm stat-tile h-100">
            <Card.Body>
              <Card.Title className="h6 text-muted">{t("payments.totalRevenue")}</Card.Title>
              <p className="display-6 mb-0 fw-bold text-primary">
                {formatMoney(summary.paidRevenue, i18n.language)}
              </p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6}>
          <Card className="border-0 shadow-sm stat-tile h-100">
            <Card.Body>
              <Card.Title className="h6 text-muted">{t("payments.totalTransactions")}</Card.Title>
              <p className="display-6 mb-0 fw-bold">{summary.count}</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6}>
          <Card className="border-0 shadow-sm stat-tile h-100">
            <Card.Body>
              <Card.Title className="h6 text-muted">{t("payments.freeEnrollments")}</Card.Title>
              <p className="display-6 mb-0 fw-bold">{summary.freeCount}</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6}>
          <Card className="border-0 shadow-sm stat-tile h-100">
            <Card.Body>
              <Card.Title className="h6 text-muted">{t("payments.refunded")}</Card.Title>
              <p className="display-6 mb-0 fw-bold">{summary.refundedCount}</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      <PaymentsTable payments={payments} showPatient />
    </>
  );
}
