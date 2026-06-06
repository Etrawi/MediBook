import { useEffect, useRef } from "react";
import { Container, Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export default function VideoCallPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const currentVideo = videoRef.current;
    
    navigator.mediaDevices
      .getUserMedia({ video: true, audio: true })
      .then((stream) => {
        if (currentVideo) {
          currentVideo.srcObject = stream;
        }
      })
      .catch((err) => {
        console.error("لم يتم السماح بالوصول للكاميرا", err);
        alert("يرجى السماح باستخدام الكاميرا والميكروفون للانضمام للمكالمة.");
      });

    return () => {
      if (currentVideo && currentVideo.srcObject) {
        const stream = currentVideo.srcObject as MediaStream;
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []); // dependencies empty as requested by ESLint

  return (
    <Container className="py-5 text-center">
      <Card className="border-0 shadow-sm p-4 mx-auto" style={{ maxWidth: "800px", backgroundColor: "#f8f9fa" }}>
        <h3 className="fw-bold mb-4 text-primary">غرفة الاستشارة الطبية المباشرة</h3>
        <div className="position-relative bg-dark rounded overflow-hidden shadow" style={{ height: "450px" }}>
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-100 h-100"
            style={{ objectFit: "cover", transform: "scaleX(-1)" }}
          />
          <div className="position-absolute bottom-0 start-50 translate-middle-x mb-4 px-4 py-2 bg-black bg-opacity-75 rounded-pill text-white fw-bold d-flex align-items-center gap-2">
            <span className="spinner-grow spinner-grow-sm text-success" role="status"></span>
            في انتظار انضمام الطبيب للمكالمة...
          </div>
        </div>
        <div className="mt-4">
          <Button variant="danger" size="lg" className="px-5 fw-bold rounded-pill" onClick={() => navigate(-1)}>
            إنهاء المكالمة
          </Button>
        </div>
      </Card>
    </Container>
  );
}