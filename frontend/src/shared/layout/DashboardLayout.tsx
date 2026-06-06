import { Container, Row, Col, Nav } from "react-bootstrap";
import { NavLink, Outlet } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../hooks/useAuth";
import Header from "../header/Header";

interface NavItem {
  to: string;
  label: string;
  end?: boolean;
}

export default function DashboardLayout({ navItems }: { navItems: NavItem[] }) {
  const { t } = useTranslation();
  const { user } = useAuth();

  return (
    <div className="d-flex flex-column min-vh-100 dashboard-layout">
      <Header />
      <Container fluid className="flex-grow-1 py-4">
        <Row>
          <Col md={3} lg={2} className="mb-3">
            <div className="dashboard-sidebar rounded shadow-sm p-3">
              <p className="small text-muted mb-2">{t("dashboard.welcome")}</p>
              <p className="fw-semibold mb-3">{user?.name}</p>
              <Nav className="flex-column gap-1 dashboard-nav">
                {navItems.map((item) => (
                  <Nav.Link
                    as={NavLink}
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className="rounded dashboard-nav-link"
                  >
                    {item.label}
                  </Nav.Link>
                ))}
              </Nav>
            </div>
          </Col>
          <Col md={9} lg={10}>
            <div className="dashboard-content rounded shadow-sm p-4">
              <Outlet />
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
