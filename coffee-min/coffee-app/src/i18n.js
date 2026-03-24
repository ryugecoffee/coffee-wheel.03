import i18n from "i18next";

i18n.init({
  resources: {
    ja: {
      translation: {
        title: "コーヒーアプリ",
        description: "まずは最小構成",
      },
    },
    en: {
      translation: {
        title: "Coffee App",
        description: "Start simple",
      },
    },
    es: {
      translation: {
        title: "Aplicación de Café",
        description: "Empezar simple",
      },
    },
  },
  lng: "ja",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;