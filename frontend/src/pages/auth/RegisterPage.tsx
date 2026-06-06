import { useState } from "react";
import type { FormEvent } from "react";
import { Container, Card, Form, Button, Alert, Row, Col } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { register } from "../../slices/auth/authSlice";

export default function RegisterPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error } = useAppSelector((s) => s.auth);
  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const result = await dispatch(register({ name, email, password })).unwrap();
      if (result.requiresActivation) {
        toast.info("تم إنشاء الحساب. يرجى انتظار تفعيل الإدارة.");
        navigate("/login");
        return;
      }
      navigate("/patient");
      toast.success("تم التسجيل بنجاح!");
    } catch {
      toast.error(error || "فشل التسجيل");
    }
  };

  return (
    <Container className="py-5" style={{ maxWidth: 500 }}>
      <Card className="auth-card shadow-sm border-0 p-3">
        <Card.Body>
          <h3 className="mb-4 text-center fw-bold">انضم الان</h3>
          {error && <Alert variant="danger">{error}</Alert>}
          <Button variant="primary" className="w-100 fw-bold mb-4" style={{ backgroundColor: "#1877f2", borderColor: "#1877f2" }}>
            فعَل حسابك مع فيسبوك
          </Button>
          <div className="text-center text-muted mb-4 small">او</div>
          
          <Form onSubmit={handleSubmit}>
            <Row>
              <Col md={12}>
                <Form.Group className="mb-3">
                  <Form.Label className="fw-bold small">الاسم *</Form.Label>
                  <Form.Control value={name} onChange={(e) => setName(e.target.value)} required minLength={5} />
                </Form.Group>
              </Col>
              <Col md={12}>
                <Form.Group className="mb-3">
                  <Form.Label className="fw-bold small">رقم الموبايل *</Form.Label>
                  <Form.Control type="tel" placeholder="مثال: 01011715804" />
                </Form.Group>
              </Col>
              <Col md={12}>
                <Form.Group className="mb-3">
                  <Form.Label className="fw-bold small">البريد الالكتروني *</Form.Label>
                  <Form.Control type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label className="fw-bold small">النوع *</Form.Label>
                  <Form.Select>
                    <option>ذكر</option>
                    <option>أنثى</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label className="fw-bold small">تاريخ الميلاد</Form.Label>
                  <Form.Control type="date" />
                </Form.Group>
              </Col>
              <Col md={12}>
                <Form.Group className="mb-3">
                  <Form.Label className="fw-bold small">كلمة المرور *</Form.Label>
                  <Form.Control type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} />
                </Form.Group>
              </Col>
              <Col md={12}>
                <Form.Group className="mb-4">
                  <Form.Label className="fw-bold small text-primary">+ إضافة التأمين الطبي</Form.Label>
                </Form.Group>
              </Col>
            </Row>
            
            <p className="small text-muted text-center mb-4">
              بقيامك بالتسجيل فانت توافق على الشروط و القوانين
            </p>
            <Button type="submit" className="w-100 fw-bold mb-3" variant="danger" size="lg" disabled={loading}>
              اشترك الان
            </Button>
          </Form>
          <p className="text-center mb-0 fw-bold">
            مسجل بالفعل في المنصة ؟ <Link to="/login" className="text-primary text-decoration-none">دخول</Link>
          </p>
        </Card.Body>
      </Card>
    </Container>
  );
}