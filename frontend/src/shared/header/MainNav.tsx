import { Navbar, Nav, Container, Button, NavDropdown, Form } from "react-bootstrap";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { useAppDispatch } from "../../hooks";
import { logout } from "../../slices/auth/authSlice";
import { applyDocumentDirection } from "../../i18n";
import { assetUrl } from "../../network/apiClient";
import { useSettings } from "../../hooks/useSettings";
import ThemeToggle from "../../components/ThemeToggle/ThemeToggle";

export default function MainNav() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { isAuthenticated, hasRole } = useAuth();
  const dispatch = useAppDispatch();
  const { settings } = useSettings();
  const [search, setSearch] = useState("");

  const switchLang = (lng: string) => {
    i18n.changeLanguage(lng);
    applyDocumentDirection(lng);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) navigate(`/doctors?q=${encodeURIComponent(search.trim())}`);
    else navigate("/doctors");
  };

  const siteName = settings?.siteName || "MediBook";

  return (
    <Navbar expand="lg" className="site-navbar" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2">
          {settings?.logoUrl ? (
            <img
              src={assetUrl(settings.logoUrl)}
              alt={siteName}
              height={36}
              className="rounded"
            />
          ) : (
            <span>{siteName}</span>
          )}
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="me-auto align-items-lg-center gap-1">
            <Nav.Link as={NavLink} to="/" end>
              {t("nav.home")}
            </Nav.Link>
            <Nav.Link as={NavLink} to="/doctors">
              {t("nav.doctors")}
            </Nav.Link>
            <Nav.Link as={NavLink} to="/about">
              {t("nav.about")}
            </Nav.Link>
            {isAuthenticated && hasRole("admin") && (
              <Nav.Link as={NavLink} to="/admin">
                {t("nav.admin")}
              </Nav.Link>
            )}
            {isAuthenticated && hasRole("professor") && (
              <Nav.Link as={NavLink} to="/professor">
                {t("nav.professor")}
              </Nav.Link>
            )}
          </Nav>
          <Form className="d-none d-lg-flex me-3" onSubmit={handleSearch}>
            <Form.Control
              type="search"
              className="nav-search"
              placeholder={t("nav.search")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </Form>
          <Nav className="align-items-lg-center gap-2">
            <ThemeToggle />
            <NavDropdown
              title={i18n.language === "ar" ? "العربية" : "EN"}
              id="lang-dropdown"
              align="end"
            >
              <NavDropdown.Item onClick={() => switchLang("en")}>English</NavDropdown.Item>
              <NavDropdown.Item onClick={() => switchLang("ar")}>العربية</NavDropdown.Item>
            </NavDropdown>
            {isAuthenticated ? (
              <>
                {hasRole("professor") && (
                  <>
                    <Nav.Link as={NavLink} to="/professor/my-patients" className="d-none d-xl-block">
                      {t("nav.myPatients")}
                    </Nav.Link>
                    <Nav.Link as={NavLink} to="/professor/profile" className="d-none d-xl-block">
                      {t("nav.profile")}
                    </Nav.Link>
                  </>
                )}
                <Button variant="outline-primary" size="sm" onClick={() => dispatch(logout())}>
                  {t("nav.logout")}
                </Button>
              </>
            ) : (
              <>
                <Nav.Link as={NavLink} to="/login" className="btn-nav-login">
                  {t("nav.login")}
                </Nav.Link>
                <Link to="/register" className="btn btn-primary btn-sm">
                  {t("nav.register")}
                </Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
