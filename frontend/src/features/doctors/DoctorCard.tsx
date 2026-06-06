import { Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import type { Doctor } from "../../types/doctor";
import { getDoctorImageUrl } from "../../utils/doctorImage";
import PriceDisplay from "../../components/PriceDisplay/PriceDisplay";
import DoctorTitleLink from "../../components/DoctorTitleLink/DoctorTitleLink";
import { getReviewCount } from "../../utils/doctorDisplay";

interface Props {
  doctor: Doctor;
}

export default function DoctorCard({ doctor }: Props) {
  const { t } = useTranslation();
  const reviews = getReviewCount(doctor._id);

  return (
    <Card className="h-100 doctor-card">
      <div className="card-img-wrap d-flex justify-content-center pt-3">
        <img
          src={getDoctorImageUrl(doctor.doctorCover)}
          alt={doctor.title}
          className="rounded-circle shadow-sm"
          style={{ width: "120px", height: "120px", objectFit: "cover", border: "4px solid #fff" }}
        />
      </div>
      <Card.Body className="d-flex flex-column p-3 text-center">
        <Card.Title className="h6 fw-bold mb-1 lh-base">
          <DoctorTitleLink doctorId={doctor._id} title={doctor.title} />
        </Card.Title>
        <small className="text-muted d-block mb-2">{doctor.category}</small>

        <div className="stars mb-3">
          {"★".repeat(4)}<span style={{color: "#ccc"}}>★</span>
          <span className="text-muted ms-1 small">({reviews} تقييم)</span>
        </div>

        <div className="text-start small text-muted mb-3" style={{ borderTop: "1px solid #eee", paddingTop: "10px" }}>
          <div className="mb-1">🩺 <strong>استشاري</strong> {doctor.category}</div>
          <div className="mb-1">📍 متاح للحجز أونلاين وبالعيادة</div>
          <div className="mb-1">⏱️ وقت الانتظار: <strong>15 دقيقة</strong></div>
        </div>

        <div className="card-footer-row mt-auto">
          <PriceDisplay price={doctor.price} discount={doctor.discount} />
          <Link to={`/doctors/${doctor._id}`} className="btn btn-primary btn-sm">
            {t("doctors.enroll")}
          </Link>
        </div>
      </Card.Body>
    </Card>
  );
}