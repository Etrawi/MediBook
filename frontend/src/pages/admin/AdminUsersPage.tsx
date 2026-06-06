import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { Table, Form, Button, Modal, Badge } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import apiClient, { getErrorMessage } from "../../network/apiClient";
import type { User, UserRole } from "../../types/user";
import PageHeader from "../../components/PageHeader/PageHeader";

// التحديث هنا: مطابقة القيم للـ Types والباك إند
const ROLES: ("" | UserRole)[] = ["", "admin", "Doctor", "Patient"];

export default function AdminUsersPage() {
  const { t } = useTranslation();
  const [users, setUsers] = useState<User[]>([]);
  const [roleFilter, setRoleFilter] = useState<"" | UserRole>("");
  const [show, setShow] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // القيمة الافتراضية بقت Patient عشان ميتغيرش حاجة بالخطأ
  const [role, setRole] = useState<UserRole>("Patient");
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const load = () => apiClient.get<User[]>("/api/users").then((r) => setUsers(r.data));

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await apiClient.post("/api/users", { name, email, password, role, isActive: true });
      toast.success(t("dashboard.userCreated"));
      setShow(false);
      setName(""); setEmail(""); setPassword("");
      load();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm(t("dashboard.confirmDeleteUser"))) return;
    await apiClient.delete(`/api/users/${id}`);
    load();
  };

  const handleToggleActive = async (user: User) => {
    if (user.role === "admin") return;
    const next = !user.isActive;
    setTogglingId(user._id);
    try {
      await apiClient.patch(`/api/users/${user._id}/active`, { isActive: next });
      toast.success(next ? t("dashboard.userActivated") : t("dashboard.userDeactivated"));
      load();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setTogglingId(null);
    }
  };

  const filteredUsers = useMemo(() => {
    if (!roleFilter) return users;
    return users.filter((u) => u.role === roleFilter);
  }, [users, roleFilter]);

  return (
    <>
      <PageHeader
        title={t("dashboard.manageUsers")}
        action={<Button onClick={() => setShow(true)}>{t("dashboard.addUser")}</Button>}
      />
      <div className="filter-bar d-flex flex-wrap align-items-center gap-3 mb-3">
        <Form.Label className="mb-0 fw-medium">{t("dashboard.filterByRole")}</Form.Label>
        <Form.Select
          className="w-auto"
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value as "" | UserRole)}
        >
          {ROLES.map((r) => (
            <option key={r || "all"} value={r}>
              {r ? t(`dashboard.role.${r}`) : t("dashboard.allRoles")}
            </option>
          ))}
        </Form.Select>
        <span className="text-muted small">
          {filteredUsers.length} / {users.length}
        </span>
      </div>
      <Table responsive hover>
        <thead>
          <tr>
            <th>{t("auth.name")}</th>
            <th>{t("auth.email")}</th>
            <th>{t("dashboard.roleLabel")}</th>
            <th>{t("dashboard.accountStatus")}</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.length === 0 ? (
            <tr>
              <td colSpan={5} className="text-center text-muted py-4">
                {t("dashboard.noUsersMatch")}
              </td>
            </tr>
          ) : (
            filteredUsers.map((u) => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td className="text-capitalize">{t(`dashboard.role.${u.role}`)}</td>
                <td>
                  {u.role === "admin" ? (
                    <Badge bg="primary">{t("dashboard.alwaysActive")}</Badge>
                  ) : (
                    <Badge bg={u.isActive !== false ? "success" : "secondary"}>
                      {u.isActive !== false ? t("dashboard.active") : t("dashboard.inactive")}
                    </Badge>
                  )}
                </td>
                <td className="text-nowrap">
                  {u.role !== "admin" && (
                    <Button
                      size="sm"
                      variant={u.isActive !== false ? "outline-warning" : "outline-success"}
                      className="me-1"
                      disabled={togglingId === u._id}
                      onClick={() => handleToggleActive(u)}
                    >
                      {u.isActive !== false
                        ? t("dashboard.deactivate")
                        : t("dashboard.activate")}
                    </Button>
                  )}
                  <Button size="sm" variant="outline-danger" onClick={() => handleDelete(u._id)}>
                    {t("dashboard.delete")}
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>

      <Modal show={show} onHide={() => setShow(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{t("dashboard.addUser")}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleCreate}>
          <Modal.Body>
            <Form.Group className="mb-2">
              <Form.Label>{t("auth.name")}</Form.Label>
              <Form.Control value={name} onChange={(e) => setName(e.target.value)} required />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>{t("auth.email")}</Form.Label>
              <Form.Control type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>{t("auth.password")}</Form.Label>
              <Form.Control type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </Form.Group>
            <Form.Group>
              <Form.Label>{t("dashboard.roleLabel")}</Form.Label>
              <Form.Select value={role} onChange={(e) => setRole(e.target.value as UserRole)}>
                <option value="Patient">مريض</option>
                <option value="Doctor">طبيب</option>
                <option value="admin">مسؤول</option>
              </Form.Select>
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button type="submit">{t("dashboard.create")}</Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  );
}