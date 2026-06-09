import { useEffect, useState, useMemo } from "react";
import { Container, Row, Col, Form, Badge, Button } from "react-bootstrap";
import { useSearchParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { fetchDoctors } from "../../slices/doctors/doctorsSlice";
import DoctorGrid from "../../features/doctors/DoctorGrid";
import { ALL_SPECIALTIES } from "../../utils/specialties";
import type { RootState } from "../../store/store";
import type { Doctor } from "../../types/doctor";
import { useGeolocation } from "../../hooks/useGeolocation"; 

const GOVERNORATES = [
  "القاهرة", "الجيزة", "الاسكندرية", "الساحل الشمالي", "القليوبية", "الغربية", "المنوفية", 
  "الفيوم", "الدقهلية", "الشرقية", "البحيرة", "دمياط", "مطروح", "أسيوط", "الإسماعيلية", 
  "الغردقة", "شرم الشيخ", "بورسعيد", "السويس", "سوهاج", "المنيا", "كفر الشيخ", "الاقصر", 
  "قنا", "أسوان", "بني سويف"
];

const INSURANCES = [
  "ايجيميد", "برايم هيلث", "ايجيكير", "ميد رايت", "ميد كوم", "المشرق", "وادى النيل", 
  "عناية مصر", "أكسا", "ميد نت", "ميدشور", "ميدي جولد", "تراي ستار", "بوبا", 
  "نقابة المهندسين", "نقابة أطباء القاهرة", "منصور جروب", "إيثيدكو", "وادي دجلة"
];

export default function DoctorsPage() {
  const dispatch = useAppDispatch();
  const { items, loading } = useAppSelector((s: RootState) => s.doctors);
  const [searchParams, setSearchParams] = useSearchParams();
  const { location, loading: geoLoading, getLocation } = useGeolocation(); 

  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [gov, setGov] = useState("");
  const [insurance, setInsurance] = useState("");
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");
  const [sortBy, setSortBy] = useState("relevant");

  useEffect(() => {
    dispatch(fetchDoctors({ published: true }));
  }, [dispatch]);

  useEffect(() => {
    if (location) {
      console.log("إحداثيات الموقع:", location);
    }
  }, [location]);

  const filteredAndSorted = useMemo(() => {
    let list = [...items];
    if (category) list = list.filter((c: Doctor) => c.category === category);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter((c: Doctor) => c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q));
    }

    if (sortBy === "priceAsc") list.sort((a, b) => a.price - b.price);
    if (sortBy === "priceDesc") list.sort((a, b) => b.price - a.price);
    if (sortBy === "rating") list.sort((a, b) => b.title.length - a.title.length);

    return list;
  }, [items, category, searchQuery, sortBy]);

  const handleCategory = (cat: string) => {
    setCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat) next.set("category", cat);
    else next.delete("category");
    setSearchParams(next);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    const next = new URLSearchParams(searchParams);
    if (e.target.value) next.set("q", e.target.value);
    else next.delete("q");
    setSearchParams(next);
  };

  return (
    <>
      <div className="text-white py-4 mb-4 text-center" style={{ backgroundColor: "var(--color-primary)" }}>
        <h2 className="fw-bold">احجز دكتور، مستشفى أو معمل بكل سهولة</h2>
      </div>
      <Container className="pb-5">
        <div className="filter-bar shadow-sm p-4 rounded mb-4" style={{ backgroundColor: "#fff", border: "1px solid #e0e0e0" }}>
          <Row className="g-3 align-items-end">
            <Col md={3}>
              <Form.Label className="small fw-bold text-muted">ابحث عن طريق التخصص</Form.Label>
              <Form.Select value={category} onChange={(e) => handleCategory(e.target.value)}>
                <option value="">جميع التخصصات</option>
                {ALL_SPECIALTIES.map((spec) => (
                  <option key={spec.id} value={spec.id}>{spec.label}</option>
                ))}
              </Form.Select>
            </Col>
            <Col md={2}>
              <div className="d-flex justify-content-between align-items-center">
                <Form.Label className="small fw-bold text-muted mb-0">في محافظة</Form.Label>
                <Button variant="link" size="sm" className="p-0 small" onClick={getLocation} disabled={geoLoading}>
                  {geoLoading ? "..." : "تلقائي"}
                </Button>
              </div>
              <Form.Select value={gov} onChange={(e) => setGov(e.target.value)}>
                <option value="">كل المحافظات</option>
                {GOVERNORATES.map((g) => (<option key={g} value={g}>{g}</option>))}
              </Form.Select>
            </Col>
            <Col md={3}>
              <Form.Label className="small fw-bold text-muted">التأمين الطبي (اختياري)</Form.Label>
              <Form.Select value={insurance} onChange={(e) => setInsurance(e.target.value)}>
                <option value="">كل التأمينات</option>
                <optgroup label="الأكثر اختياراً">
                  <option value="bupa">بوبا</option>
                  <option value="metlife">ميتلايف اليكو</option>
                  <option value="axa">أكسا</option>
                </optgroup>
                <optgroup label="شركات أخرى">
                  {INSURANCES.map((i) => <option key={i} value={i}>{i}</option>)}
                </optgroup>
              </Form.Select>
            </Col>
            <Col md={4}>
              <Form.Label className="small fw-bold text-muted">ابحث بالاسم</Form.Label>
              <Form.Control type="text" placeholder="اسم الدكتور أو المستشفى..." value={searchQuery} onChange={handleSearch} />
            </Col>
          </Row>
        </div>

        <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
          <h5 className="fw-bold mb-0">نتائج البحث <Badge bg="danger" className="ms-2">{filteredAndSorted.length}</Badge></h5>
          <div className="d-flex align-items-center gap-2">
            <span className="text-muted small fw-bold text-nowrap">ترتيب حسب:</span>
            <Form.Select size="sm" style={{ width: "160px" }} value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="relevant">الأكثر تطابقاً</option>
              <option value="rating">أعلى التقييمات</option>
              <option value="priceAsc">الأقل سعراً</option>
              <option value="priceDesc">الأعلى سعراً</option>
            </Form.Select>
          </div>
        </div>
        <DoctorGrid doctors={filteredAndSorted} loading={loading} emptyMessage="لم يتم العثور على أطباء تطابق بحثك." />
      </Container>
    </>
  );
}