import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { Form, Button, Alert, Card } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import apiClient, { getErrorMessage } from "../../network/apiClient";
import PageHeader from "../../components/PageHeader/PageHeader";
import PaymentsTable from "../../components/PaymentsTable/PaymentsTable";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";
import { useAuth } from "../../hooks/useAuth";
import { fetchMe } from "../../slices/auth/authSlice";
import { useAppDispatch } from "../../hooks";
import type { PaymentRecord } from "../../types/payment";

export default function ProfilePage() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const dispatch = useAppDispatch();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [paymentsLoading, setPaymentsLoading] = useState(true);

  useEffect(() => {
    apiClient
      .get<PaymentRecord[]>("/api/payments/my-payments")
      .then((res) => setPayments(res.data))
      .finally(() => setPaymentsLoading(false));
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const payload: Record<string, string> = { name, email };
      if (password) payload.password = password;
      await apiClient.patch("/api/users/me", payload);
      await dispatch(fetchMe());
      setMessage("Profile updated.");
      setPassword("");
      toast.success("Saved");
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  return (
    <>
      <PageHeader title={t("nav.profile")} />
      {message && <Alert variant="success">{message}</Alert>}
      <Form onSubmit={handleSubmit} style={{ maxWidth: 480 }} className="mb-5">
        <Form.Group className="mb-3">
          <Form.Label>{t("auth.name")}</Form.Label>
          <Form.Control value={name} onChange={(e) => setName(e.target.value)} required />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>{t("auth.email")}</Form.Label>
          <Form.Control type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>New {t("auth.password")} (optional)</Form.Label>
          <Form.Control type="password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={8} />
        </Form.Group>
        <Button type="submit">{t("dashboard.save")}</Button>
      </Form>

      <Card className="border-0 shadow-sm">
        <Card.Body>
          <h5 className="fw-bold mb-3">{t("payments.myTitle")}</h5>
          {paymentsLoading ? (
            <LoadingSpinner />
          ) : (
            <PaymentsTable payments={payments} showDoctorLink />
          )}
        </Card.Body>
      </Card>
    </>
  );
}
