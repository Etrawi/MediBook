import { Button } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { useTheme } from "../../context/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useTranslation();

  return (
    <Button
      variant="outline-secondary"
      size="sm"
      onClick={toggleTheme}
      className="theme-toggle-btn"
      title={theme === "light" ? t("theme.switchDark") : t("theme.switchLight")}
      aria-label={theme === "light" ? t("theme.switchDark") : t("theme.switchLight")}
    >
      {theme === "light" ? "🌙" : "☀️"}
    </Button>
  );
}
