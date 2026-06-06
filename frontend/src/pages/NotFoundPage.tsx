import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function NotFoundPage() {
  const { t } = useTranslation();
  return (
    <Container className="text-center py-5">
      <h1>404</h1>
      <p>{t("common.notFound")}</p>
      <Link to="/" className="btn btn-primary">{t("common.backHome")}</Link>
    </Container>
  );
}
