import { Outlet } from "react-router-dom";
import Header from "../header/Header";
import Footer from "../footer/Footer";
import { useSettings } from "../../hooks/useSettings";

export default function MainLayout() {
  const { settings } = useSettings();

  return (
    <div className="d-flex flex-column min-vh-100">
      {settings?.headerScripts && (
        <div dangerouslySetInnerHTML={{ __html: settings.headerScripts }} />
      )}
      <Header />
      <main className="flex-grow-1 site-main">
        <Outlet />
      </main>
      <Footer />
      {settings?.footerScripts && (
        <div dangerouslySetInnerHTML={{ __html: settings.footerScripts }} />
      )}
    </div>
  );
}
