import { useState } from "react";
import type { FormEvent } from "react";
import { Form, Button, Row, Col, Card } from "react-bootstrap";
import { toast } from "react-toastify";
import apiClient, { getErrorMessage } from "../../network/apiClient";
import PageHeader from "../../components/PageHeader/PageHeader";
import { useAuth } from "../../hooks/useAuth";

const LOCATIONS = {
  "القاهرة": ["مصر الجديدة", "مدينة نصر", "المعادي", "التجمع", "حدائق القبة", "مدينة العبور", "المنيل", "شبرا", "وسط البلد", "مدينة السلام", "الرحاب", "الزمالك", "الزيتون", "السيدة زينب", "الشروق", "العاشر من رمضان", "العباسية", "القطامية", "المرج", "المطرية", "المقطم", "النزهة الجديدة", "بولاق", "حدائق المعادي", "حدائق حلوان", "حلوان", "دار السلام", "شبرا الخيمة", "عين شمس", "مدينة المستقبل", "مدينة بدر", "مدينتي", "مصر القديمة"],
  "الجيزة": ["الدقي والمهندسين", "6 اكتوبر", "الهرم", "فيصل", "الشيخ زايد", "حدائق الأهرام", "العجوزة", "حدائق اكتوبر", "الجيزة الجديدة", "البدراشين", "الحوامدية", "العياط", "إمبابة", "بولاق الدكرور", "ميدان الجيزة"],
  "الاسكندرية": ["محطة الرمل", "رشدي", "سموحة", "سبورتينج", "سيدي جابر", "لوران", "كامب شيزار", "الإبراهيمية", "جانكليس", "ابو قير", "الأزاريطه", "السيوف", "الشاطبي", "العامرية", "العجمي", "العصافرة", "المنتزه", "المندرة", "المنشية", "الورديان", "باكوس", "بحري", "برج العرب", "بولكلي", "جليم", "زيزينيا", "سابا باشا", "سان ستيفانو", "ستانلي", "سيدي بشر", "شارع فؤاد", "فلمنج", "فيكتوريا", "كفر عبده", "كليوباترا", "كينج ماريوط", "محرم بيك", "مصطفى كامل", "ميامي"],
  "القليوبية": ["القناطر الخيرية", "شبين القناطر", "مركز بنها", "قليوب"],
  "الغربية": ["سمنود", "طنطا", "مركز كفر الزيات", "المحلة الكبرى"],
  "المنوفية": ["قويسنا", "الشهداء", "اشمون", "شبين الكوم", "منوف", "مدينة السادات", "بركة السبع"],
  "الفيوم": ["ابشواي", "مدينة الفيوم"],
  "الدقهلية": ["أجا", "بلقاس", "دكرنس", "شربين", "السنبلاوين", "المنصورة", "ميت غمر"],
  "الشرقية": ["أبو حماد", "بلبيس", "الزقازيق", "منيا القمح", "فاقوس"],
  "البحيرة": ["ايتاى البارود", "كوم حمادة", "دمنهور", "مركز كفر الدوار"],
  "دمياط": ["فارسكور", "مدينة دمياط الجديدة", "مدينة دمياط"],
  "مطروح": ["مرسى مطروح"],
  "أسيوط": ["ابنوب", "ديروط", "منفلوط", "مركز أسيوط"],
  "الإسماعيلية": ["القنطره", "مدينة الإسماعيلية"],
  "الغردقة": ["مدينة الغردقة"],
  "شرم الشيخ": ["مدينة شرم الشيخ"],
  "بورسعيد": ["مدينة بورسعيد", "بورفؤاد"],
  "السويس": ["مدينة السويس"],
  "سوهاج": ["مدينة سوهاج"],
  "المنيا": ["مركز المنيا"],
  "كفر الشيخ": ["قلين", "مركز كفر الشيخ"],
  "الاقصر": ["مدينة الاقصر", "إسنا"],
  "قنا": ["مركز قنا", "نجع حمادى", "دشنا"],
  "أسوان": ["أسوان", "ادفو", "كوم امبو", "دراو"],
  "بني سويف": ["مدينة بنى سويف"]
};

export default function AdminSettingsPage() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [selectedGov, setSelectedGov] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await apiClient.patch("/api/users/me", { name, email, phone, birthDate, address: `${selectedGov} - ${selectedRegion}` });
      toast.success("تم تحديث الملف الشخصي بنجاح");
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  return (
    <>
      <PageHeader title="ادارة الملف الشخصي" />
      <Card className="border-0 shadow-sm p-4">
        <Form onSubmit={handleSubmit}>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label className="fw-bold small">الاسم *</Form.Label>
                <Form.Control value={name} onChange={(e) => setName(e.target.value)} required />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label className="fw-bold small">البريد الالكتروني *</Form.Label>
                <Form.Control type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label className="fw-bold small">رقم الموبايل *</Form.Label>
                <Form.Control type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label className="fw-bold small">تاريخ الميلاد</Form.Label>
                <Form.Control type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label className="fw-bold small">المحافظة</Form.Label>
                <Form.Select value={selectedGov} onChange={(e) => { setSelectedGov(e.target.value); setSelectedRegion(""); }}>
                  <option value="">اختر المحافظة</option>
                  {Object.keys(LOCATIONS).map(gov => <option key={gov} value={gov}>{gov}</option>)}
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label className="fw-bold small">المنطقة</Form.Label>
                <Form.Select value={selectedRegion} onChange={(e) => setSelectedRegion(e.target.value)} disabled={!selectedGov}>
                  <option value="">كل المناطق</option>
                  {selectedGov && LOCATIONS[selectedGov as keyof typeof LOCATIONS].map(region => 
                    <option key={region} value={region}>{region}</option>
                  )}
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>
          <div className="d-flex gap-2 mt-3">
            <Button type="submit" variant="primary">حفظ</Button>
            <Button variant="outline-secondary">إلغاء</Button>
          </div>
        </Form>
      </Card>
    </>
  );
}