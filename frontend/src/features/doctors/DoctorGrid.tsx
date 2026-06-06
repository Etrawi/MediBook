import { Row, Col } from "react-bootstrap";
import DoctorCard from "./DoctorCard";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";
import EmptyState from "../../components/EmptyState/EmptyState";
import type { Doctor } from "../../types/doctor";

interface Props {
  doctors: Doctor[];
  loading?: boolean;
  emptyMessage?: string;
}

export default function DoctorGrid({ doctors, loading, emptyMessage }: Props) {
  if (loading) return <LoadingSpinner />;
  if (!doctors.length) return <EmptyState message={emptyMessage || "No doctors found."} />;

  return (
    <Row xs={1} md={2} lg={3} className="g-4">
      {doctors.map((doctor) => (
        <Col key={doctor._id}>
          <DoctorCard doctor={doctor} />
        </Col>
      ))}
    </Row>
  );
}
