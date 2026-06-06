import { useEffect, useState } from "react";
import { Container, Alert, Spinner } from "react-bootstrap";
import { Link, useSearchParams } from "react-router-dom";
import { useAppDispatch } from "../../hooks";
import {
  fetchMyDoctors,
  verifyCheckout,
} from "../../slices/enrollments/enrollmentsSlice";

export default function CheckoutSuccessPage() {
  const [params] = useSearchParams();
  const dispatch = useAppDispatch();
  const doctorId = params.get("doctorId");
  const sessionId = params.get("session_id");
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function confirmEnrollment() {
      try {
        if (sessionId) {
          await dispatch(verifyCheckout(sessionId)).unwrap();
        }
        await dispatch(fetchMyDoctors()).unwrap();
        if (!cancelled) setStatus("success");
      } catch (err) {
        if (!cancelled) {
          setStatus("error");
          setErrorMessage(
            typeof err === "string" ? err : "Could not confirm enrollment. Please contact support.",
          );
        }
      }
    }

    confirmEnrollment();
    return () => {
      cancelled = true;
    };
  }, [dispatch, sessionId]);

  if (status === "loading") {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" role="status" className="mb-3" />
        <p className="text-muted">Confirming your enrollment…</p>
      </Container>
    );
  }

  return (
    <Container className="text-center py-5">
      {status === "success" ? (
        <Alert variant="success" className="d-inline-block">
          Payment successful! Your doctor is now available in My Doctors.
          {doctorId && ` (Doctor ID: ${doctorId})`}
        </Alert>
      ) : (
        <Alert variant="warning" className="d-inline-block">
          Payment received, but enrollment could not be confirmed yet. {errorMessage}
        </Alert>
      )}
      <div className="mt-4">
        <Link to="/patient/my-doctors" className="btn btn-primary me-2">
          My Doctors
        </Link>
        <Link to="/patient/profile" className="btn btn-outline-primary me-2">
          Profile
        </Link>
        <Link to="/doctors" className="btn btn-outline-secondary">
          Browse More
        </Link>
      </div>
    </Container>
  );
}
