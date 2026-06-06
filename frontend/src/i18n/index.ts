import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import en from "./locales/en.json";
import ar from "./locales/ar.json";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      ar: { translation: ar },
    },
    fallbackLng: "en",
    interpolation: { escapeValue: false },
  });

export function applyDocumentDirection(lng: string) {
  const isAr = lng === "ar";
  document.documentElement.dir = isAr ? "rtl" : "ltr";
  document.documentElement.lang = lng;
  document.body.classList.toggle("lang-ar", isAr);
  document.body.classList.toggle("lang-en", !isAr);
  document.body.classList.toggle("rtl-bootstrap", isAr);
}

applyDocumentDirection(i18n.language || "en");

export default i18n;
