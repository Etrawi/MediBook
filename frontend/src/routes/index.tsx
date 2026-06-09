import { Routes, Route } from "react-router-dom";
import MainLayout from "../shared/layout/MainLayout";
import DashboardLayout from "../shared/layout/DashboardLayout";
import { ProtectedRoute } from "../components/guards/ProtectedRoute";
import { RoleRoute } from "../components/guards/RoleRoute";
import { GuestRoute } from "../components/guards/GuestRoute";
import HomePage from "../pages/public/HomePage";
import DoctorsPage from "../pages/public/DoctorsPage";
import DoctorDetailPage from "../pages/public/DoctorDetailPage";
import AboutPage from "../pages/public/AboutPage";
import ContactPage from "../pages/public/ContactPage";
import TermsOfService from "../pages/public/legal/TermsOfService";
import PrivacyPolicy from "../pages/public/legal/PrivacyPolicy";
import DoctorPrivacyPolicy from "../pages/public/legal/DoctorPrivacyPolicy";
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import PatientOverviewPage from "../pages/patient/PatientOverviewPage";
import MyDoctorsPage from "../pages/patient/MyDoctorsPage";
import ProfilePage from "../pages/patient/ProfilePage";
import VideoCallPage from "../pages/patient/VideoCallPage";
import CheckoutSuccessPage from "../pages/checkout/CheckoutSuccessPage";
import CheckoutCancelPage from "../pages/checkout/CheckoutCancelPage";
import ProfessorOverviewPage from "../pages/doctor/ProfessorOverviewPage";
import ProfessorDoctorsPage from "../pages/doctor/DoctorPage";
import ProfessorDoctorFormPage from "../pages/doctor/ProfessorFormPage";
import ProfessorAppointmentsPage from "../pages/doctor/ProfessorAppointmentsPage";
import ProfessorAvailabilityPage from "../pages/doctor/ProfessorAvailabilityPage";
import AdminDashboardPage from "../pages/admin/AdminDashboardPage";
import AdminDoctorsPage from "../pages/admin/AdminDoctorsPage";
import AdminDoctorFormPage from "../pages/admin/AdminDoctorFormPage";
import AdminUsersPage from "../pages/admin/AdminUsersPage";
import AdminAuthorsPage from "../pages/admin/AdminAuthorsPage";
import AdminSettingsPage from "../pages/admin/AdminSettingsPage";
import AdminPaymentsPage from "../pages/admin/AdminPaymentsPage";
import NotFoundPage from "../pages/NotFoundPage";
import { useTranslation } from "react-i18next";
import type { UserRole } from "../types/user";

function AdminLayoutWrapper() {
  const { t } = useTranslation();
  return (
    <DashboardLayout
      navItems={[
        { to: "/admin", label: t("dashboard.overview"), end: true },
        { to: "/admin/doctors", label: t("dashboard.manageDoctors") },
        { to: "/admin/users", label: t("dashboard.manageUsers") },
        { to: "/admin/authors", label: t("dashboard.manageAuthors") },
        { to: "/admin/payments", label: t("payments.adminTitle") },
        { to: "/admin/settings", label: t("dashboard.siteSettings") },
      ]}
    />
  );
}

function ProfessorLayoutWrapper() {
  const { t } = useTranslation();
  return (
    <DashboardLayout
      navItems={[
        { to: "/professor", label: t("dashboard.overview"), end: true },
        { to: "/professor/appointments", label: "الحجوزات القادمة" },
        { to: "/professor/availability", label: "إدارة المواعيد" },
      ]}
    />
  );
}

function PatientLayoutWrapper() {
  return (
    <DashboardLayout
      navItems={[
        { to: "/patient", label: "نظرة عامة", end: true },
        { to: "/patient/my-doctors", label: "مواعيدي" },
        { to: "/patient/profile", label: "إدارة الملف الشخصي" },
      ]}
    />
  );
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/doctors" element={<DoctorsPage />} />
        <Route path="/doctors/:id" element={<DoctorDetailPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/terms" element={<TermsOfService />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/privacy-doctors" element={<DoctorPrivacyPolicy />} />
        <Route path="/checkout/success" element={<CheckoutSuccessPage />} />
        <Route path="/checkout/cancel" element={<CheckoutCancelPage />} />

        <Route element={<GuestRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<RoleRoute roles={["Patient", "patient"] as unknown as UserRole[]} />}>
          <Route element={<PatientLayoutWrapper />}>
            <Route path="/patient" element={<PatientOverviewPage />} />
            <Route path="/patient/my-doctors" element={<MyDoctorsPage />} />
            <Route path="/patient/profile" element={<ProfilePage />} />
          </Route>
          <Route path="/patient/call/:id" element={<VideoCallPage />} />
        </Route>

        <Route element={<RoleRoute roles={["Doctor", "doctor", "professor"] as unknown as UserRole[]} />}>
          <Route element={<ProfessorLayoutWrapper />}>
            <Route path="/professor" element={<ProfessorOverviewPage />} />
            <Route path="/professor/doctors" element={<ProfessorDoctorsPage />} />
            <Route path="/professor/doctors/new" element={<ProfessorDoctorFormPage />} />
            <Route path="/professor/doctors/:id/edit" element={<ProfessorDoctorFormPage />} />
            <Route path="/professor/appointments" element={<ProfessorAppointmentsPage />} />
            <Route path="/professor/availability" element={<ProfessorAvailabilityPage />} />
          </Route>
        </Route>

        <Route element={<RoleRoute roles={["admin"] as unknown as UserRole[]} />}>
          <Route element={<AdminLayoutWrapper />}>
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/admin/doctors" element={<AdminDoctorsPage />} />
            <Route path="/admin/doctors/new" element={<AdminDoctorFormPage />} />
            <Route path="/admin/doctors/:id/edit" element={<AdminDoctorFormPage />} />
            <Route path="/admin/users" element={<AdminUsersPage />} />
            <Route path="/admin/authors" element={<AdminAuthorsPage />} />
            <Route path="/admin/payments" element={<AdminPaymentsPage />} />
            <Route path="/admin/settings" element={<AdminSettingsPage />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}