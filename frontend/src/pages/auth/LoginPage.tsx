import { useState } from "react";
import type { FormEvent } from "react";
import { Container, Card, Form, Button, Alert } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { login } from "../../slices/auth/authSlice";

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error } = useAppSelector((s) => s.auth);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const result = await dispatch(login({ email, password })).unwrap();
      if (result.user.role === "admin") navigate("/admin");
      else if (result.user.role === "Doctor") navigate("/professor");
      else navigate("/patient");
      toast.success("تم تسجيل الدخول بنجاح!");
    } catch {
      toast.error(error || "فشل تسجيل الدخول");
    }
  };

  return (
    <Container className="py-5" style={{ maxWidth: 450 }}>
      <Card className="auth-card shadow-sm border-0 p-3">
        <Card.Body>
          <h3 className="mb-4 text-center fw-bold">دخول</h3>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label className="fw-bold small">الموبايل او البريد الالكتروني *</Form.Label>
              <Form.Control type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label className="fw-bold small">كلمة المرور *</Form.Label>
              <Form.Control type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </Form.Group>
            <div className="d-flex justify-content-between align-items-center mb-4">
              <Link to="#" className="text-decoration-none small">نسيت كلمة المرور؟</Link>
            </div>
            <Button type="submit" className="w-100 fw-bold mb-3" variant="primary" size="lg" disabled={loading}>
              دخول
            </Button>
            <div className="text-center text-muted mb-3 small">او</div>
            <Button variant="primary" className="w-100 fw-bold mb-4" style={{ backgroundColor: "#1877f2", borderColor: "#1877f2" }}>
              فعَل حسابك مع فيسبوك
            </Button>
          </Form>
          <p className="text-center mb-0 fw-bold">
            مستخدم جديد ؟ <Link to="/register" className="text-primary text-decoration-none">انضم الان</Link>
          </p>
        </Card.Body>
      </Card>
    </Container>
  );
}