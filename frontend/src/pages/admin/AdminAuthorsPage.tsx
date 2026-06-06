import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Table, Form, Button, Modal } from "react-bootstrap";
import { toast } from "react-toastify";
import apiClient, { getErrorMessage } from "../../network/apiClient";
import type { Author } from "../../types/doctor";
import PageHeader from "../../components/PageHeader/PageHeader";

export default function AdminAuthorsPage() {
  const [authors, setAuthors] = useState<Author[]>([]);
  const [show, setShow] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [email, setEmail] = useState("");

  const load = () => apiClient.get<Author[]>("/api/authors").then((r) => setAuthors(r.data));

  useEffect(() => {
    load();
  }, []);

  const openCreate = () => {
    setEditId(null);
    setName("");
    setBio("");
    setEmail("");
    setShow(true);
  };

  const openEdit = (a: Author) => {
    setEditId(a._id);
    setName(a.name);
    setBio(a.bio || "");
    setEmail(a.email || "");
    setShow(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      if (editId) {
        await apiClient.put(`/api/authors/${editId}`, { name, bio, email });
      } else {
        await apiClient.post("/api/authors", { name, bio, email });
      }
      toast.success("Saved");
      setShow(false);
      load();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete author?")) return;
    await apiClient.delete(`/api/authors/${id}`);
    load();
  };

  return (
    <>
      <PageHeader title="Authors" action={<Button onClick={openCreate}>Add Author</Button>} />
      <Table responsive hover>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {authors.map((a) => (
            <tr key={a._id}>
              <td>{a.name}</td>
              <td>{a.email}</td>
              <td>
                <Button size="sm" variant="outline-primary" className="me-1" onClick={() => openEdit(a)}>Edit</Button>
                <Button size="sm" variant="outline-danger" onClick={() => handleDelete(a._id)}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={show} onHide={() => setShow(false)}>
        <Modal.Header closeButton><Modal.Title>{editId ? "Edit" : "Add"} Author</Modal.Title></Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-2">
              <Form.Label>Name</Form.Label>
              <Form.Control value={name} onChange={(e) => setName(e.target.value)} required minLength={5} />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Bio</Form.Label>
              <Form.Control as="textarea" rows={3} value={bio} onChange={(e) => setBio(e.target.value)} required minLength={15} />
            </Form.Group>
            <Form.Group>
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button type="submit">Save</Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  );
}
