import { Container } from "react-bootstrap";
import { useTranslation } from "react-i18next";
export default function TopBar() {
  const { t } = useTranslation();

  return (
    <div className="site-topbar d-none d-md-block">
      <Container className="d-flex justify-content-between align-items-center">
        <div className="d-flex gap-4">
          <span>Support@MediBook.com</span>
          <span>+20(101)171-5804</span>
        </div>
        <div className="d-flex gap-3">
          <span>{t("topbar.trusted")}</span>
        </div>
      </Container>
    </div>
  );
}
