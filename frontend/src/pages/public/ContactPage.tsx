import { Container, Row, Col, Form, Button } from "react-bootstrap";
import PageHero from "../../components/PageHero/PageHero";
import { toast } from "react-toastify";

export default function ContactPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("تم إرسال رسالتك بنجاح. سنتواصل معك قريباً.");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <>
      <PageHero title="اتصل بنا" />
      <Container className="py-5">
        <Row className="g-5">
          <Col lg={8}>
            <div className="bg-white p-4 rounded shadow-sm border">
              <h4 className="fw-bold mb-4">نحن سعداء لتلقي استفساراتكم واقتراحاتكم.</h4>
              <Form onSubmit={handleSubmit}>
                <Row className="g-3">
                  <Col md={12}>
                    <Form.Group>
                      <Form.Label className="small fw-bold">الاسم *</Form.Label>
                      <Form.Control required />
                    </Form.Group>
                  </Col>
                  <Col md={12}>
                    <Form.Group>
                      <Form.Label className="small fw-bold">رقم الموبايل *</Form.Label>
                      <Form.Control type="tel" required />
                    </Form.Group>
                  </Col>
                  <Col md={12}>
                    <Form.Group>
                      <Form.Label className="small fw-bold">البريد الالكتروني *</Form.Label>
                      <Form.Control type="email" required />
                    </Form.Group>
                  </Col>
                  <Col md={12}>
                    <Form.Group>
                      <Form.Label className="small fw-bold">تعليقات *</Form.Label>
                      <Form.Control as="textarea" rows={5} required />
                    </Form.Group>
                  </Col>
                </Row>
                <Button type="submit" variant="primary" className="mt-4 px-5 fw-bold w-100">
                  ارسال
                </Button>
              </Form>
            </div>
          </Col>
          <Col lg={4}>
            <div className="bg-light p-4 rounded shadow-sm border h-100">
              <div className="mb-5">
                <h5 className="fw-bold text-dark mb-3">العنوان</h5>
                <p className="text-muted">١٢٤ شارع عثمان بن عفان خلف الكليه الحربيه - مصر الجديدة</p>
              </div>
              <div>
                <h5 className="fw-bold text-dark mb-3">راسلنا على</h5>
                <a href="mailto:customercare@medibook.com" className="text-decoration-none text-primary fw-bold">
                  customercare@medibook.com
                </a>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </>
  );
}