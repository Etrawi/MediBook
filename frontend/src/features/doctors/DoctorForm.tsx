import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Form, Button, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import apiClient, { getErrorMessage } from "../../network/apiClient";
import type { Doctor } from "../../types/doctor";
import type { Author } from "../../types/doctor";
// 1. استدعاء قائمة التخصصات الطبية اللي عملناها
import { ALL_SPECIALTIES } from "../../utils/specialties";

interface Props {
  doctor?: Doctor;
  authors: Author[];
  redirectTo: string;
}

export default function DoctorForm({ doctor, authors, redirectTo }: Props) {
  const navigate = useNavigate();
  const [title, setTitle] = useState(doctor?.title || "");
  const [description, setDescription] = useState(doctor?.description || "");
  const [price, setPrice] = useState(doctor?.price?.toString() || "200");
  const [discount, setDiscount] = useState(doctor?.discount?.toString() || "0");
  // 2. تغيير التخصص الافتراضي لتخصص طبي
  const [category, setCategory] = useState(doctor?.category || "general-practice");
  const [author, setAuthor] = useState(
    typeof doctor?.author === "object" ? doctor.author._id : (doctor?.author as string) || "",
  );
  const [tags, setTags] = useState(doctor?.tags?.join(", ") || "");
  const [isPublished, setIsPublished] = useState(doctor?.isPublished || false);
  const [cover, setCover] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (doctor) {
      setTitle(doctor.title);
      setDescription(doctor.description);
      setPrice(String(doctor.price));
      setDiscount(String(doctor.discount || 0));
      setCategory(doctor.category);
      setTags(doctor.tags.join(", "));
      setIsPublished(doctor.isPublished);
    }
  }, [doctor]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const form = new FormData();
    form.append("title", title);
    form.append("description", description);
    form.append("price", price);
    form.append("discount", discount);
    form.append("category", category);
    form.append("author", author);
    form.append("tags", JSON.stringify(tags.split(",").map((t) => t.trim()).filter(Boolean)));
    form.append("isPublished", String(isPublished));
    if (cover) form.append("doctorCover", cover);

    try {
      if (doctor) {
        await apiClient.put(`/api/doctors/${doctor._id}`, form, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("تم تحديث بيانات الطبيب بنجاح");
      } else {
        await apiClient.post("/api/doctors", form, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("تم إضافة الطبيب بنجاح");
      }
      navigate(redirectTo);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>اسم الطبيب (Title)</Form.Label>
            <Form.Control value={title} onChange={(e) => setTitle(e.target.value)} required minLength={5} placeholder="مثال: د. أنور محمد" />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>التخصص (Category)</Form.Label>
            {/* 3. هنا خلينا الـ Dropdown يعرض التخصصات الطبية */}
            <Form.Select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="" disabled>اختر التخصص...</option>
              {ALL_SPECIALTIES.map((spec) => (
                <option key={spec.id} value={spec.id}>
                  {spec.label}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>
      <Form.Group className="mb-3">
        <Form.Label>نبذة عن الطبيب (Description)</Form.Label>
        <Form.Control as="textarea" rows={4} value={description} onChange={(e) => setDescription(e.target.value)} required minLength={25} />
      </Form.Group>
      <Row>
        <Col md={4}>
          <Form.Group className="mb-3">
            <Form.Label>سعر الكشف بالجنيه (Price)</Form.Label>
            <Form.Control type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
          </Form.Group>
        </Col>
        <Col md={4}>
          <Form.Group className="mb-3">
            <Form.Label>خصم (Discount)</Form.Label>
            <Form.Control type="number" value={discount} onChange={(e) => setDiscount(e.target.value)} />
          </Form.Group>
        </Col>
        <Col md={4}>
          <Form.Group className="mb-3">
            <Form.Label>المؤلف / مقدم الخدمة (Author)</Form.Label>
            <Form.Select value={author} onChange={(e) => setAuthor(e.target.value)} required>
              <option value="">Select author...</option>
              {authors.map((a) => (
                <option key={a._id} value={a._id}>{a.name}</option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>
      <Form.Group className="mb-3">
        <Form.Label>الكلمات المفتاحية (Tags)</Form.Label>
        <Form.Control value={tags} onChange={(e) => setTags(e.target.value)} placeholder="مثال: قلب, باطنة, استشارة" required />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>صورة الطبيب (Cover image)</Form.Label>
        <Form.Control type="file" accept="image/*" onChange={(e) => setCover((e.target as HTMLInputElement).files?.[0] || null)} />
      </Form.Group>
      <Form.Check
        type="switch"
        className="mb-3"
        label="نشر الطبيب (Published)"
        checked={isPublished}
        onChange={(e) => setIsPublished(e.target.checked)}
      />
      <Button type="submit" variant="success" disabled={loading}>{loading ? "جاري الحفظ..." : "حفظ بيانات الطبيب"}</Button>
    </Form>
  );
}