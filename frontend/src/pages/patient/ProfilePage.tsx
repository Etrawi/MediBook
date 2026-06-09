import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { Form, Button, Card, Row, Col, ProgressBar } from "react-bootstrap"; // تم إضافة ProgressBar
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
  const { user } = useAuth();
  const dispatch = useAppDispatch();
  
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [address, setAddress] = useState(user?.address || "");
  const [insurance, setInsurance] = useState(user?.insurance || "");
  const [password, setPassword] = useState("");
  
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [paymentsLoading, setPaymentsLoading] = useState(true);

  const calculateCompletion = () => {
    const fields = [name, phone, address, insurance];
    const filled = fields.filter((f) => f && f.length > 0).length;
    return Math.round((filled / fields.length) * 100);
  };

  useEffect(() => {
    apiClient
      .get<PaymentRecord[]>("/api/payments/my-payments")
      .then((res) => setPayments(res.data))
      .finally(() => setPaymentsLoading(false));
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const payload: Record<string, string> = { name, email, phone, address, insurance };
      if (password) payload.password = password;
      await apiClient.patch("/api/users/me", payload);
      await dispatch(fetchMe());
      setPassword("");
      toast.success("تم تحديث بياناتك بنجاح");
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  return (
    <>
      <PageHeader title="إدارة الملف الشخصي" />
      
      <Card className="border-0 shadow-sm p-4 mb-4" style={{ maxWidth: "800px" }}>
         <div className="d-flex justify-content-between mb-1">
            <span className="small fw-bold">اكتمال الملف الشخصي</span>
            <span className="small text-primary fw-bold">{calculateCompletion()}%</span>
         </div>
         <ProgressBar now={calculateCompletion()} variant="success" style={{ height: '8px' }} />
      </Card>

      <Card className="border-0 shadow-sm p-4 mb-5" style={{ maxWidth: "800px" }}>
        <h5 className="fw-bold mb-4 text-primary">تحديث بيانات المريض الأساسية</h5>
        <Form onSubmit={handleSubmit}>
          <Row className="g-3">
            <Col md={6}>
              <Form.Group>
                <Form.Label className="small fw-bold">الاسم بالكامل</Form.Label>
                <Form.Control value={name} onChange={(e) => setName(e.target.value)} required />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label className="small fw-bold">البريد الإلكتروني</Form.Label>
                <Form.Control type="email" value={email} onChange={(e) => setEmail(e.target.value)} required disabled />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label className="small fw-bold">رقم الموبايل</Form.Label>
                <Form.Control type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01xxxxxxxxx" />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label className="small fw-bold">المدينة / العنوان</Form.Label>
                <Form.Control type="text" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="مثال: طنطا، الغربية" />
              </Form.Group>
            </Col>
            <Col md={12}>
              <Form.Group>
                <Form.Label className="small fw-bold">التأمين الطبي الخاص بك</Form.Label>
                <Form.Control type="text" value={insurance} onChange={(e) => setInsurance(e.target.value)} placeholder="اكتب اسم شركة التأمين..." />
              </Form.Group>
            </Col>
            <Col md={12}>
              <Form.Group>
                <Form.Label className="small fw-bold text-danger">تغيير كلمة المرور (اختياري)</Form.Label>
                <Form.Control type="password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={8} placeholder="اتركه فارغاً إذا لم ترغب في التغيير" />
              </Form.Group>
            </Col>
          </Row>
          <Button type="submit" variant="primary" className="mt-4 px-5 fw-bold">حفظ التعديلات</Button>
        </Form>
      </Card>

      <Card className="border-0 shadow-sm p-4">
        <h5 className="fw-bold mb-3">السجل الطبي والمدفوعات</h5>
        {paymentsLoading ? <LoadingSpinner /> : <PaymentsTable payments={payments} showDoctorLink />}
      </Card>
    </>
  );
}