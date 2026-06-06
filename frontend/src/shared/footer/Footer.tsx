import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useSettings } from "../../hooks/useSettings";

export default function Footer() {
  const { settings } = useSettings();
  const siteName = settings?.siteName || "MediBook";

  return (
    <footer className="site-footer text-light pt-5 pb-3" style={{ backgroundColor: "#1a2e28" }}>
      <Container>
        <Row className="gy-4 mb-5">
          {/* العمود الأول */}
          <Col lg={4} md={6}>
            <div className="footer-brand text-white fw-bold fs-3 mb-3">{siteName}</div>
            <p className="small text-muted mb-4 pe-lg-4" style={{ lineHeight: "1.8" }}>
              كل الرعاية الصحية. تجربتك أسهل، أسرع، وأكثر أماناً مع نخبة من أفضل الأطباء.
            </p>
            <div className="d-flex gap-2">
              <span className="badge bg-dark border border-secondary px-3 py-2">App Store 🍏</span>
              <span className="badge bg-dark border border-secondary px-3 py-2">Google Play ▶️</span>
            </div>
          </Col>
          
          {/* العمود الثاني */}
          <Col lg={2} md={3} sm={6}>
            <h6 className="fw-bold text-white mb-3">{siteName}</h6>
            <ul className="list-unstyled small d-flex flex-column gap-3">
              <li><Link to="/about" className="text-muted text-decoration-none">من نحن</Link></li>
              <li><Link to="/about" className="text-muted text-decoration-none">فريق {siteName}</Link></li>
              <li><Link to="#" className="text-muted text-decoration-none">وظائف</Link></li>
              <li><Link to="#" className="text-muted text-decoration-none">الصحافة</Link></li>
            </ul>
          </Col>

          {/* العمود الثالث */}
          <Col lg={2} md={3} sm={6}>
            <h6 className="fw-bold text-white mb-3">ابحث عن طريق</h6>
            <ul className="list-unstyled small d-flex flex-column gap-3">
              <li><Link to="/doctors" className="text-muted text-decoration-none">التخصص</Link></li>
              <li><Link to="/doctors" className="text-muted text-decoration-none">المنطقة</Link></li>
              <li><Link to="/doctors" className="text-muted text-decoration-none">التأمين</Link></li>
              <li><Link to="/doctors" className="text-muted text-decoration-none">المستشفى</Link></li>
              <li><Link to="/doctors" className="text-muted text-decoration-none">المركز</Link></li>
            </ul>
          </Col>

          {/* العمود الرابع */}
          <Col lg={2} md={3} sm={6}>
            <h6 className="fw-bold text-white mb-3">هل أنت طبيب ؟</h6>
            <ul className="list-unstyled small d-flex flex-column gap-3">
              <li><Link to="/register" className="text-muted text-decoration-none">انضم الى أطباء {siteName}</Link></li>
            </ul>
          </Col>

          {/* العمود الخامس */}
          <Col lg={2} md={3} sm={6}>
            <h6 className="fw-bold text-white mb-3">تحتاج للمساعدة ؟</h6>
            <ul className="list-unstyled small d-flex flex-column gap-3">
              <li><Link to="#" className="text-muted text-decoration-none">مكتبة طبية</Link></li>
              <li><Link to="/contact" className="text-muted text-decoration-none">اتصل بنا</Link></li>
              <li><Link to="/terms" className="text-muted text-decoration-none">شروط الاستخدام</Link></li>
              <li><Link to="/privacy" className="text-muted text-decoration-none">اتفاقية الخصوصية</Link></li>
              <li><Link to="/privacy-doctors" className="text-muted text-decoration-none">اتفاقية الخصوصية للأطباء</Link></li>
            </ul>
          </Col>
        </Row>

        <hr className="border-secondary mb-4" />
        
        <Row className="align-items-center">
          <Col md={6} className="text-center text-md-start mb-3 mb-md-0">
            <small className="text-muted">&copy; {new Date().getFullYear()} {siteName}. جميع الحقوق محفوظة.</small>
          </Col>
          <Col md={6} className="text-center text-md-end text-muted fs-5">
            <i className="fa-brands fa-facebook mx-2"></i>
            <i className="fa-brands fa-instagram mx-2"></i>
            <i className="fa-brands fa-twitter mx-2"></i>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}