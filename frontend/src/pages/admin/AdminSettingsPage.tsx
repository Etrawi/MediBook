import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Form, Button, Row, Col } from "react-bootstrap";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";
import apiClient, { getErrorMessage } from "../../network/apiClient";
import PageHeader from "../../components/PageHeader/PageHeader";
import { useSettings } from "../../hooks/useSettings";

export default function AdminSettingsPage() {
  const { t } = useTranslation();
  const { settings } = useSettings();
  const [siteName, setSiteName] = useState("");
  const [description, setDescription] = useState("");
  const [keywords, setKeywords] = useState("");
  const [headerScripts, setHeaderScripts] = useState("");
  const [footerScripts, setFooterScripts] = useState("");
  const [defaultLocale, setDefaultLocale] = useState<"en" | "ar">("en");
  const [logo, setLogo] = useState<File | null>(null);
  const [favicon, setFavicon] = useState<File | null>(null);

  useEffect(() => {
    if (settings) {
      setSiteName(settings.siteName);
      setDescription(settings.description);
      setKeywords(settings.keywords?.join(", ") || "");
      setHeaderScripts(settings.headerScripts);
      setFooterScripts(settings.footerScripts);
      setDefaultLocale(settings.defaultLocale);
    }
  }, [settings]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const form = new FormData();
    form.append("siteName", siteName);
    form.append("description", description);
    form.append("keywords", keywords);
    form.append("headerScripts", headerScripts);
    form.append("footerScripts", footerScripts);
    form.append("defaultLocale", defaultLocale);
    if (logo) form.append("logo", logo);
    if (favicon) form.append("favicon", favicon);

    try {
      await apiClient.put("/api/settings", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Settings saved");
      window.location.reload();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  return (
    <>
      <PageHeader title={t("dashboard.siteSettings")} />
      <Form onSubmit={handleSubmit}>
        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Site name</Form.Label>
              <Form.Control value={siteName} onChange={(e) => setSiteName(e.target.value)} />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Default locale</Form.Label>
              <Form.Select value={defaultLocale} onChange={(e) => setDefaultLocale(e.target.value as "en" | "ar")}>
                <option value="en">English</option>
                <option value="ar">Arabic</option>
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>
        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control as="textarea" rows={2} value={description} onChange={(e) => setDescription(e.target.value)} />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Keywords (comma separated)</Form.Label>
          <Form.Control value={keywords} onChange={(e) => setKeywords(e.target.value)} />
        </Form.Group>
        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Logo</Form.Label>
              <Form.Control type="file" accept="image/*" onChange={(e) => setLogo((e.target as HTMLInputElement).files?.[0] || null)} />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Favicon</Form.Label>
              <Form.Control type="file" accept="image/*" onChange={(e) => setFavicon((e.target as HTMLInputElement).files?.[0] || null)} />
            </Form.Group>
          </Col>
        </Row>
        <Form.Group className="mb-3">
          <Form.Label>Header scripts (HTML/JS)</Form.Label>
          <Form.Control as="textarea" rows={3} value={headerScripts} onChange={(e) => setHeaderScripts(e.target.value)} />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Footer scripts (HTML/JS)</Form.Label>
          <Form.Control as="textarea" rows={3} value={footerScripts} onChange={(e) => setFooterScripts(e.target.value)} />
        </Form.Group>
        <Button type="submit">{t("dashboard.save")}</Button>
      </Form>
    </>
  );
}
