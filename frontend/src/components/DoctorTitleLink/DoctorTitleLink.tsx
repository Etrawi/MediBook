import { Link } from "react-router-dom";

interface Props {
  doctorId: string;
  title: string;
  className?: string;
}

export default function DoctorTitleLink({ doctorId, title, className = "" }: Props) {
  return (
    <Link to={`/doctors/${doctorId}`} className={`doctor-title-link ${className}`.trim()}>
      {title}
    </Link>
  );
}
