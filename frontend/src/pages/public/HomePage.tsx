/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useMemo } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { fetchDoctors } from "../../slices/doctors/doctorsSlice";
import DoctorGrid from "../../features/doctors/DoctorGrid";
import { useSettings } from "../../hooks/useSettings";
import { TOP_SPECIALTIES } from "../../utils/specialties";

export default function HomePage() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { items, loading } = useAppSelector((s: any) => s.doctors);
  const { settings } = useSettings();

  useEffect(() => {
    dispatch(fetchDoctors({ published: true }));
  }, [dispatch]);

  const featured = items.slice(0, 6);
  
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    TOP_SPECIALTIES.forEach((spec) => {
      counts[spec.id] = items.filter((i: any) => i.category === spec.id).length;
    });
    return counts;
  }, [items]);

  return (
    <>
      <section className="home-hero">
        <Container>
          <Row className="align-items-center g-4">
            <Col lg={6}>
              <span className="hero-badge mb-3">✓ {t("home.trusted")}</span>
              <h1 className="mb-3">{t("home.heroTitle")}</h1>
              <p className="text-muted mb-4 fs-5">{t("home.heroSubtitle")}</p>
              <div className="d-flex flex-wrap gap-3">
                <Link to="/doctors" className="btn btn-primary btn-lg">
                  {t("home.getStarted")}
                </Link>
                <Link to="/doctors" className="btn btn-outline-primary btn-lg">
                  {t("home.browseDoctors")}
                </Link>
              </div>
            </Col>
            <Col lg={6} className="text-center">
              <img
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=500&fit=crop"
                alt="Medical Team"
                className="home-hero-img rounded shadow"
              />
            </Col>
          </Row>
        </Container>
      </section>

      <div className="feature-strip">
        <Container>
          <Row>
            {[
              { icon: "🩺", key: "feature1" },
              { icon: "👨‍⚕️", key: "feature2" },
              { icon: "💊", key: "feature3" },
            ].map(({ icon, key }) => (
              <Col md={4} key={key}>
                <div className="feature-strip-item">
                  <div className="feature-strip-icon">{icon}</div>
                  <span className="fw-semibold">{t(`home.${key}`)}</span>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </div>

      <Container className="py-5">
        <h2 className="section-title text-center">
          {t("home.topCategories")}{" "}
          <span className="accent-word">{t("home.categoriesWord")}</span>
        </h2>
        <p className="section-subtitle text-center">{t("home.categoriesSubtitle")}</p>
        <Row xs={2} md={4} className="g-3 mb-5">
          {TOP_SPECIALTIES.map((spec) => (
            <Col key={spec.id}>
              <Link to={`/doctors?category=${spec.id}`} className="category-tile">
                <div className="category-tile-icon fs-1 mb-2">{spec.icon}</div>
                <div className="fw-semibold text-capitalize">{spec.label}</div>
                <small className="text-muted">
                  {categoryCounts[spec.id] || 0} {t("home.doctorsCount")}
                </small>
              </Link>
            </Col>
          ))}
        </Row>

        <Row className="about-block align-items-center g-4">
          <Col lg={6}>
            <img
              src="https://images.unsplash.com/photo-1550831107-1553da8c8464?w=800&h=500&fit=crop&q=80"
              alt="Hospital"
              className="img-fluid rounded shadow"
              style={{ objectFit: "cover", maxHeight: 320, width: "100%" }}
            />
          </Col>
          <Col lg={6}>
            <p className="section-accent text-uppercase small fw-bold mb-2">
              {settings?.siteName || "MediBook"}
            </p>
            <h2 className="fw-bold mb-4">{t("home.aboutTitle")}</h2>
            {["aboutF1", "aboutF2", "aboutF3"].map((key) => (
              <div className="about-feature" key={key}>
                <div className="about-feature-icon">✓</div>
                <div>
                  <strong>{t(`home.${key}Title`)}</strong>
                  <p className="small mb-0 opacity-75">{t(`home.${key}Desc`)}</p>
                </div>
              </div>
            ))}
            <Link to="/about" className="btn btn-accent mt-2">
              {t("home.learnMore")}
            </Link>
          </Col>
        </Row>

        <div className="py-5">
          <h2 className="section-title">
            {t("home.findDoctor")}{" "}
            <span className="accent-word">{t("home.doctorWord")}</span>
          </h2>
          <p className="section-subtitle">{t("home.featuredSubtitle")}</p>
          <DoctorGrid doctors={featured} loading={loading} />
          {items.length > 6 && (
            <div className="text-center mt-4">
              <Link to="/doctors" className="btn btn-outline-primary">
                {t("home.viewAll")}
              </Link>
            </div>
          )}
        </div>

        <section className="stats-section">
          <Container>
            <Row className="text-center g-4">
              <Col xs={6} md={3}>
                <span className="stat-num">{items.length}+</span>
                <span className="stat-label">{t("home.statDoctors")}</span>
              </Col>
              <Col xs={6} md={3}>
                <span className="stat-num">24/7</span>
                <span className="stat-label">{t("home.statAccess")}</span>
              </Col>
              <Col xs={6} md={3}>
                <span className="stat-num">100%</span>
                <span className="stat-label">{t("home.statOnline")}</span>
              </Col>
              <Col xs={6} md={3}>
                <span className="stat-num">4.9</span>
                <span className="stat-label">{t("home.statRating")}</span>
              </Col>
            </Row>
          </Container>
        </section>
      </Container>
    </>
  );
}