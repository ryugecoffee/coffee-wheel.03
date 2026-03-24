import i18n from "i18next";

i18n.init({
  resources: {
    ja: {
      translation: {
        title: "コーヒーアプリ",
        description: "まずは最小構成",
        country: "国",
        variety: "品種",
        dripper: "ドリッパー",
        countryPlaceholder: "例: Ethiopia",
        varietyPlaceholder: "例: Geisha",
        dripperPlaceholder: "例: V60",
        preview: "プレビュー",
        save: "保存",
        savedMessage: "保存しました",
      },
    },
    en: {
      translation: {
        title: "Coffee App",
        description: "Start simple",
        country: "Country",
        variety: "Variety",
        dripper: "Dripper",
        countryPlaceholder: "e.g. Ethiopia",
        varietyPlaceholder: "e.g. Geisha",
        dripperPlaceholder: "e.g. V60",
        preview: "Preview",
        save: "Save",
        savedMessage: "Saved",
      },
    },
    es: {
      translation: {
        title: "Aplicación de Café",
        description: "Empezar simple",
        country: "País",
        variety: "Variedad",
        dripper: "Dripper",
        countryPlaceholder: "ej. Ethiopia",
        varietyPlaceholder: "ej. Geisha",
        dripperPlaceholder: "ej. V60",
        preview: "Vista previa",
        save: "Guardar",
        savedMessage: "Guardado",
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