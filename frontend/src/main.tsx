import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { ToastContainer } from "react-toastify";
import { useTranslation } from "react-i18next";

import "bootstrap/dist/css/bootstrap.min.css";
import "react-toastify/dist/ReactToastify.css";
import "./styles/theme.css";

import { library } from "@fortawesome/fontawesome-svg-core";
import { faEye, faPen, faTrash, faPlus } from "@fortawesome/free-solid-svg-icons";

import App from "./App";
import { store } from "./store/store";
import "./i18n";
import { applyDocumentDirection } from "./i18n";
import { ThemeProvider } from "./context/ThemeContext";

library.add(faEye, faPen, faTrash, faPlus);

function RtlBootstrap() {
  const { i18n } = useTranslation();

  useEffect(() => {
    applyDocumentDirection(i18n.language);
    const id = "bootstrap-rtl";
    const existing = document.getElementById(id);
    if (i18n.language === "ar") {
      if (!existing) {
        const link = document.createElement("link");
        link.id = id;
        link.rel = "stylesheet";
        link.href = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css";
        document.head.appendChild(link);
      }
    } else {
      existing?.remove();
    }
  }, [i18n.language]);

  return null;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <ThemeProvider>
        <BrowserRouter>
          <RtlBootstrap />
          <App />
          <ToastContainer position="top-right" theme="colored" />
        </BrowserRouter>
      </ThemeProvider>
    </Provider>
  </StrictMode>,
);
