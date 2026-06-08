import { Container, Card, Button } from "react-bootstrap";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

export default function VideoCallPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const roomName = `MediBook_Consultation_Room_${id}`;

  return (
    <Container className="py-5 text-center">
      <Card className="border-0 shadow-sm p-3 mx-auto" style={{ maxWidth: "1000px", backgroundColor: "#f8f9fa" }}>
        <h3 className="fw-bold mb-3 text-primary">غرفة الاستشارة الطبية المباشرة</h3>
        <p className="text-muted small mb-4">أنت الآن متصل في غرفة آمنة ومشفّرة مع طبيبك المعالج.</p>
        
        <div className="rounded overflow-hidden shadow mb-4" style={{ height: "600px", backgroundColor: "#000" }}>
          <iframe
            src={`https://meet.jit.si/${roomName}#config.prejoinPageEnabled=false&userInfo.displayName="${user?.name || 'مريض'}"`}
            allow="camera; microphone; fullscreen; display-capture; autoplay"
            style={{ height: "100%", width: "100%", border: "0" }}
          />
        </div>

        <div>
          <Button variant="danger" size="lg" className="px-5 fw-bold rounded-pill" onClick={() => navigate(-1)}>
            <i className="fa-solid fa-phone-slash me-2"></i> إنهاء المكالمة
          </Button>
        </div>
      </Card>
    </Container>
  );
}