import { Container, Alert } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function CheckoutCancelPage() {
  return (
    <Container className="text-center py-5">
      <Alert variant="warning" className="d-inline-block">Checkout was cancelled.</Alert>
      <div className="mt-4">
        <Link to="/doctors" className="btn btn-primary">Back to Doctors</Link>
      </div>
    </Container>
  );
}
