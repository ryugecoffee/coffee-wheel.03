import { useEffect, useState } from "react";
import i18n from "./i18n.js";

function App() {
  const [lang, setLang] = useState("ja");
  const [country, setCountry] = useState("");
  const [variety, setVariety] = useState("");
  const [dripper, setDripper] = useState("");

  const changeLang = (newLang) => {
    i18n.changeLanguage(newLang);
    setLang(newLang);
  };

  useEffect(() => {
    const saved = localStorage.getItem("coffee-note");
    if (saved) {
      const data = JSON.parse(saved);
      setCountry(data.country || "");
      setVariety(data.variety || "");
      setDripper(data.dripper || "");
    }
  }, []);

  const handleSave = () => {
    const data = {
      country,
      variety,
      dripper,
    };
    localStorage.setItem("coffee-note", JSON.stringify(data));
    alert(i18n.t("savedMessage"));
  };

  return (
    <div style={{ padding: 40, maxWidth: 720, margin: "0 auto" }}>
      <h1>{i18n.t("title")}</h1>
      <p>{i18n.t("description")}</p>

      <div style={{ display: "flex", gap: 8, marginTop: 16, marginBottom: 24 }}>
        <button onClick={() => changeLang("ja")}>日本語</button>
        <button onClick={() => changeLang("en")}>EN</button>
        <button onClick={() => changeLang("es")}>ES</button>
      </div>

      <div style={{ display: "grid", gap: 16 }}>
        <div>
          <label>{i18n.t("country")}</label>
          <input
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder={i18n.t("countryPlaceholder")}
            style={{
              display: "block",
              width: "100%",
              marginTop: 6,
              padding: 10,
              fontSize: 16,
            }}
          />
        </div>

        <div>
          <label>{i18n.t("variety")}</label>
          <input
            type="text"
            value={variety}
            onChange={(e) => setVariety(e.target.value)}
            placeholder={i18n.t("varietyPlaceholder")}
            style={{
              display: "block",
              width: "100%",
              marginTop: 6,
              padding: 10,
              fontSize: 16,
            }}
          />
        </div>

        <div>
          <label>{i18n.t("dripper")}</label>
          <input
            type="text"
            value={dripper}
            onChange={(e) => setDripper(e.target.value)}
            placeholder={i18n.t("dripperPlaceholder")}
            style={{
              display: "block",
              width: "100%",
              marginTop: 6,
              padding: 10,
              fontSize: 16,
            }}
          />
        </div>
      </div>

      <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
        <button onClick={handleSave}>{i18n.t("save")}</button>
      </div>

      <div
        style={{
          marginTop: 32,
          padding: 20,
          border: "1px solid #ddd",
          borderRadius: 12,
        }}
      >
        <h2>{i18n.t("preview")}</h2>
        <p><strong>{i18n.t("country")}:</strong> {country || "-"}</p>
        <p><strong>{i18n.t("variety")}:</strong> {variety || "-"}</p>
        <p><strong>{i18n.t("dripper")}:</strong> {dripper || "-"}</p>
      </div>

      <p style={{ marginTop: 16 }}>Current language: {lang}</p>
    </div>
  );
}

export default App;