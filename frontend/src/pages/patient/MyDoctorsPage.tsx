import { useEffect, useState } from "react";
import { Container, Row, Col, Card, Badge } from "react-bootstrap";
import apiClient from "../../network/apiClient";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";
import PageHeader from "../../components/PageHeader/PageHeader";

interface Booking {
  _id: string;
  enrolledAt: string;
  status: string;
  doctor: {
    title: string;
    price: number;
    doctorCover?: string;
  };
}

export default function MyDoctorsPage() {
  const [appointments, setAppointments] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient.get<Booking[]>("/api/enrollments/my-appointments")
      .then((res) => setAppointments(res.data))
      .catch((err) => console.error("Error:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <Container className="py-4">
      <PageHeader title="مواعيدي" />
      
      {appointments.length === 0 ? (
        <div className="text-center py-5">
           <h5 className="text-muted">لا توجد مواعيد محجوزة حالياً.</h5>
        </div>
      ) : (
        <Row className="g-3">
          {appointments.map((app) => (
            <Col md={6} lg={4} key={app._id}>
              <Card className="shadow-sm border-0 h-100">
                <Card.Body>
                  <h5 className="fw-bold">{app.doctor?.title || "طبيب"}</h5>
                  <p className="text-muted small mb-1">السعر: {app.doctor?.price} EGP</p>
                  <p className="text-muted small mb-2">تاريخ الحجز: {new Date(app.enrolledAt).toLocaleDateString()}</p>
                  
                  <Badge bg={app.status === "active" ? "success" : "secondary"}>
                    {app.status === "active" ? "تم تأكيد الحجز" : "قيد المعالجة"}
                  </Badge>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}