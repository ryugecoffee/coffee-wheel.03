import { useState } from "react";
import i18n from "./i18n.js";

function App() {
  const [lang, setLang] = useState("ja");

  const changeLang = (newLang) => {
    i18n.changeLanguage(newLang);
    setLang(newLang);
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>{i18n.t("title")}</h1>
      <p>{i18n.t("description")}</p>

      <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
        <button onClick={() => changeLang("ja")}>日本語</button>
        <button onClick={() => changeLang("en")}>EN</button>
        <button onClick={() => changeLang("es")}>ES</button>
      </div>

      <p style={{ marginTop: 16 }}>Current language: {lang}</p>
    </div>
  );
}

export default App;