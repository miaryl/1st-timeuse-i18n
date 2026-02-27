import { useTranslation } from "react-i18next";

export default function App() {
  const { t, i18n } = useTranslation();

  const changeLang = (lang) => {
    i18n.changeLanguage(lang);
  };

  return (
    <div style={{ textAlign: "center", padding: 20 }}>
      <h1>{t("welcome")}</h1>
      <button onClick={() => changeLang("es")}>🇪🇸 ES</button>
      <button onClick={() => changeLang("ca")}>🏴 CA</button>
      <p>{t("change")}</p>
    </div>
  );
}
