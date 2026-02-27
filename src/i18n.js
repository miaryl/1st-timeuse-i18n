import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "es", // Spanish default
    debug: true,
    resources: {
      es: {
        translation: {
          welcome: "Bienvenido a mi página web",
          change: "Cambiar idioma"
        }
      },
      ca: {
        translation: {
          welcome: "Benvingut al meu lloc web",
          change: "Canvia l'idioma"
        }
      }
    }
  });

export default i18n;
