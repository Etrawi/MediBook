import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Form, Button, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import apiClient, { getErrorMessage } from "../../network/apiClient";
import type { Doctor, Author } from "../../types/doctor";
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
  const [category, setCategory] = useState(doctor?.category || "general-practice");
  const [author, setAuthor] = useState(
    typeof doctor?.author === "object" ? doctor.author._id : (doctor?.author as string) || "",
  );
  
  // تم إزالة as any هنا بفضل تحديث الـ Interface
  const [address, setAddress] = useState(doctor?.address || "");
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
      setAddress(doctor.address || ""); // تم إزالة as any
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
    form.append("address", address); 
    form.append("tags", JSON.stringify(tags.split(",").map((t) => t.trim()).filter(Boolean)));
    form.append("isPublished", String(isPublished));
    if (cover) form.append("doctorCover", cover);

    try {
      if (doctor) {
        await apiClient.put(`/api/doctors/${doctor._id}`, form, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Doctor updated successfully");
      } else {
        await apiClient.post("/api/doctors", form, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Doctor created successfully");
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
            <Form.Label>Doctor Name (Title)</Form.Label>
            <Form.Control value={title} onChange={(e) => setTitle(e.target.value)} required minLength={5} placeholder="e.g. Dr. Anwr Mohamed" />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Specialty (Category)</Form.Label>
            <Form.Select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="" disabled>Select Specialty...</option>
              {ALL_SPECIALTIES.map((spec) => (
                <option key={spec.id} value={spec.id}>{spec.label}</option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>
      <Form.Group className="mb-3">
        <Form.Label>About Doctor (Description)</Form.Label>
        <Form.Control as="textarea" rows={4} value={description} onChange={(e) => setDescription(e.target.value)} required minLength={25} />
      </Form.Group>
      
      {/* حقل العنوان */}
      <Form.Group className="mb-3">
        <Form.Label>عنوان العيادة</Form.Label>
        <Form.Control value={address} onChange={(e) => setAddress(e.target.value)} placeholder="مثال: شارع الرئيسي - طنطا" />
      </Form.Group>

      <Row>
        <Col md={4}>
          <Form.Group className="mb-3">
            <Form.Label>Consultation Fee (EGP)</Form.Label>
            <Form.Control type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
          </Form.Group>
        </Col>
        <Col md={4}>
          <Form.Group className="mb-3">
            <Form.Label>Discount</Form.Label>
            <Form.Control type="number" value={discount} onChange={(e) => setDiscount(e.target.value)} />
          </Form.Group>
        </Col>
        <Col md={4}>
          <Form.Group className="mb-3">
            <Form.Label>Provider (Author)</Form.Label>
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
        <Form.Label>Tags</Form.Label>
        <Form.Control value={tags} onChange={(e) => setTags(e.target.value)} placeholder="e.g. Cardiology, Consultation" required />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Cover Image</Form.Label>
        <Form.Control type="file" accept="image/*" onChange={(e) => setCover((e.target as HTMLInputElement).files?.[0] || null)} />
      </Form.Group>
      <Form.Check
        type="switch"
        className="mb-3"
        label="Publish Profile"
        checked={isPublished}
        onChange={(e) => setIsPublished(e.target.checked)}
      />
      <Button type="submit" variant="success" disabled={loading}>{loading ? "Saving..." : "Save Profile"}</Button>
    </Form>
  );
}