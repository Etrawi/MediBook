import { useEffect, useState, useMemo } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Container, Row, Col, Button, Alert, Accordion } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { fetchDoctorById, fetchDoctors } from "../../slices/doctors/doctorsSlice";
import { checkEnrollment, createCheckout } from "../../slices/enrollments/enrollmentsSlice";
import { useAuth } from "../../hooks/useAuth";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";
import PriceDisplay from "../../components/PriceDisplay/PriceDisplay";
import PageHero from "../../components/PageHero/PageHero";
import DoctorGrid from "../../features/doctors/DoctorGrid";
import { getErrorMessage } from "../../network/apiClient";
import { getDoctorImageUrl } from "../../utils/doctorImage";
import {
  getDoctorRating,
  getReviewCount,
  getLessonCount,
  getDurationLabel,
} from "../../utils/doctorDisplay";
import { useSettings } from "../../hooks/useSettings";

export default function DoctorDetailPage() {
  const { id } = useParams();
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { selected, items } = useAppSelector((s: any) => s.doctors);
  const { user, isAuthenticated } = useAuth();
  const { settings } = useSettings();
  const [enrolled, setEnrolled] = useState(false);
  const [checking, setChecking] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState("");
  
  const isPatient = user?.role?.toLowerCase() === "patient";

  const availableSlots = useMemo(() => {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMin = now.getMinutes();
    const formattedTime = `${currentHour % 12 || 12}:${currentMin < 10 ? '0'+currentMin : currentMin} ${currentHour >= 12 ? 'مساءً' : 'صباحاً'}`;
    
    return [
      `اليوم - ${formattedTime} (متاح الآن)`,
      `اليوم - 08:00 مساءً`,
      `غداً - 02:00 مساءً`,
      `غداً - 04:30 مساءً`
    ];
  }, []);

  useEffect(() => {
    if (availableSlots.length > 0) {
      setSelectedSlot(availableSlots[0]);
    }
  }, [availableSlots]);

  useEffect(() => {
    if (id) dispatch(fetchDoctorById(id));
    dispatch(fetchDoctors({ published: true }));
  }, [dispatch, id]);

  useEffect(() => {
    let cancelled = false;
    const verifyStatus = async () => {
      if (!id || !isAuthenticated || !isPatient) {
        if (!cancelled) {
          // This is now safely inside an async function to avoid ESLint error
          setEnrolled(false);
        }
        return;
      }
      setChecking(true);
      try {
        const r = await dispatch(checkEnrollment(id)).unwrap();
        if (!cancelled) setEnrolled(r.enrolled);
      } catch {
        if (!cancelled) setEnrolled(false);
      } finally {
        if (!cancelled) setChecking(false);
      }
    };
    verifyStatus();
    return () => { cancelled = true; };
  }, [dispatch, id, isAuthenticated, isPatient]);

  const related = useMemo(() => {
    if (!selected) return [];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return items.filter((c: any) => c._id !== selected._id && c.category === selected.category).slice(0, 3);
  }, [items, selected]);

  if (!selected) return <LoadingSpinner />;

  const authorName = typeof selected.author === "object" ? selected.author.name : "";
  const siteName = settings?.siteName || "MediBook";
  const rating = getDoctorRating(selected._id);
  const reviews = getReviewCount(selected._id);
  const learnItems = selected.tags?.length ? selected.tags : [selected.category];

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    if (!isPatient) {
      toast.error(t("doctors.patientsOnly"));
      return;
    }
    try {
      const result = await dispatch(createCheckout(selected._id)).unwrap();
      if (result.url) window.location.href = result.url;
    } catch (err: unknown) {
      toast.error(getErrorMessage(err));
    }
  };

  const isCurrentSlot = selectedSlot.includes("متاح الآن");

  return (
    <>
      <PageHero
        title={t("doctors.detailTitle")}
        crumbs={[
          { label: siteName, to: "/" },
          { label: t("nav.doctors"), to: "/doctors" },
          { label: selected.title },
        ]}
      />
      <Container className="pb-5">
        <Row className="g-4">
          <Col lg={8}>
            <h1 className="fw-bold mb-2">{selected.title}</h1>
            <div className="detail-rating mb-2">
              {"★".repeat(5)}
              <span className="text-muted ms-2 small">
                {rating.toFixed(1)} ({reviews} {t("doctors.reviews")})
              </span>
            </div>
            <div className="detail-meta-row">
              <span>
                {t("doctors.by")} <strong>{authorName}</strong>
              </span>
              <span className="text-capitalize">{selected.category}</span>
              {selected.dateCreated && (
                <span>
                  {t("doctors.updated")}{" "}
                  {new Date(selected.dateCreated).toLocaleDateString()}
                </span>
              )}
            </div>

            <h5 className="fw-bold mt-4">{t("doctors.description")}</h5>
            <p className="text-secondary">{selected.description}</p>

            <div className="learn-box">
              <h5 className="fw-bold mb-3">{t("doctors.whatYouLearn")}</h5>
              <ul>
                {learnItems.map((item: string) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <h5 className="fw-bold">{t("doctors.requirements")}</h5>
            <ul className="text-secondary">
              <li>{t("doctors.req1")}</li>
              <li>{t("doctors.req2")}</li>
            </ul>

            <h5 className="fw-bold mt-4">{t("doctors.curriculum")}</h5>
            <Accordion defaultActiveKey="0" className="border rounded overflow-hidden">
              <Accordion.Item eventKey="0">
                <Accordion.Header>
                  {t("doctors.section1")} — {getLessonCount(selected)} {t("doctors.lessons")}
                </Accordion.Header>
                <Accordion.Body className="p-0">
                  {learnItems.map((appointment: string, i: number) => (
                    <div
                      key={appointment}
                      className="d-flex justify-content-between align-items-center px-3 py-2 border-bottom"
                    >
                      <span className="small">
                        <span className="text-primary me-2">▶</span>
                        {appointment}
                      </span>
                      <span className="text-muted small">{8 + i}:00</span>
                    </div>
                  ))}
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>

            <div className="mt-5 p-4 border rounded">
              <h5 className="fw-bold mb-3">{t("doctors.instructor")}</h5>
              <div className="d-flex gap-3 align-items-start">
                <div
                  className="instructor-avatar rounded-circle d-flex align-items-center justify-content-center"
                  style={{ width: 64, height: 64, fontSize: "1.5rem" }}
                >
                  {authorName.charAt(0)}
                </div>
                <div>
                  <h6 className="fw-bold mb-1">{authorName}</h6>
                  <p className="text-muted small mb-0">
                    {typeof selected.author === "object" && selected.author.bio
                      ? selected.author.bio
                      : t("doctors.instructorBio")}
                  </p>
                </div>
              </div>
            </div>
          </Col>

          <Col lg={4}>
            <div className="doctor-sidebar-card">
              <div className="preview-wrap">
                <img src={getDoctorImageUrl(selected.doctorCover)} alt={selected.title} />
                <div className="play-btn">
                  <span>▶</span>
                </div>
              </div>
              <div className="doctor-sidebar-body">
                <PriceDisplay price={selected.price} discount={selected.discount} size="lg" />
                <ul className="doctor-feature-list">
                  <li>
                    <span className="feat-icon">📊</span>
                    {t("doctors.levelBeginner")}
                  </li>
                  <li>
                    <span className="feat-icon">📹</span>
                    {getLessonCount(selected)} {t("doctors.lessons")}
                  </li>
                  <li>
                    <span className="feat-icon">⏱</span>
                    {getDurationLabel(selected)}
                  </li>
                  <li>
                    <span className="feat-icon">📁</span>
                    <span className="text-capitalize">{selected.category}</span>
                  </li>
                  <li>
                    <span className="feat-icon">🌐</span>
                    {t("doctors.language")}
                  </li>
                  <li>
                    <span className="feat-icon">♾</span>
                    {t("doctors.lifetimeAccess")}
                  </li>
                </ul>
                
                {enrolled ? (
                  <>
                    <Alert variant="success" className="small border-0">
                      {t("doctors.enrolled")}
                    </Alert>
                    <div className="mb-3 mt-3 text-start">
                      <label className="small fw-bold mb-1">موعدك المحجوز:</label>
                      <select 
                        className="form-select text-muted mb-2 fw-bold" 
                        value={selectedSlot}
                        onChange={(e) => setSelectedSlot(e.target.value)}
                      >
                        {availableSlots.map(slot => (
                          <option key={slot} value={slot}>{slot}</option>
                        ))}
                      </select>
                    </div>
                    {isCurrentSlot ? (
                      <Button className="w-100 mb-2" size="lg" onClick={() => navigate(`/patient/call/${selected._id}`)}>
                        {t("doctors.startLearning")}
                      </Button>
                    ) : (
                      <Button className="w-100 mb-2" size="lg" variant="secondary" disabled>
                        المكالمة تبدأ في الموعد المحدد
                      </Button>
                    )}
                  </>
                ) : (
                  <>
                    <div className="mb-3 mt-3 text-start">
                      <label className="small fw-bold mb-1">اختر الموعد المناسب:</label>
                      <select 
                        className="form-select text-muted mb-2" 
                        value={selectedSlot}
                        onChange={(e) => setSelectedSlot(e.target.value)}
                      >
                        {availableSlots.map(slot => (
                          <option key={slot} value={slot}>{slot}</option>
                        ))}
                      </select>
                    </div>
                    <Button
                      className="w-100 mb-2"
                      size="lg"
                      onClick={handleEnroll}
                      disabled={checking || (!isPatient && isAuthenticated)}
                    >
                      {!isAuthenticated
                        ? t("doctors.enroll")
                        : isPatient
                          ? t("doctors.enroll")
                          : t("doctors.patientsOnly")}
                    </Button>
                  </>
                )}
                <Link to="/doctors" className="btn btn-outline-primary w-100">
                  {t("doctors.browseMore")}
                </Link>
              </div>
            </div>
          </Col>
        </Row>

        {related.length > 0 && (
          <div className="mt-5 pt-4">
            <h2 className="section-title mb-4">{t("doctors.related")}</h2>
            <DoctorGrid doctors={related} />
          </div>
        )}
      </Container>
    </>
  );
}