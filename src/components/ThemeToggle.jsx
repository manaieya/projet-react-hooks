import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

export default function ThemeToggle() {
  const { theme, setLight, setDark } = useContext(ThemeContext);

  return (
    <div style={{ marginTop: 30, textAlign: "center" }}>
      <p style={{ fontSize: "1.2em" }}>
        Thème actuel : <strong>{theme === "light" ? "☀️ Clair" : "🌙 Sombre"}</strong>
      </p>
      <button
        onClick={setLight}
        style={{
          marginRight: 10,
          padding: "10px 15px",
          fontSize: "1.2em",
          cursor: "pointer",
          borderRadius: "50%",
          background: theme === "light" ? "#ffd966" : "#555",
          color: "#222",
          border: "none",
        }}
      >
        ☀️
      </button>

      <button
        onClick={setDark}
        style={{
          padding: "10px 15px",
          fontSize: "1.2em",
          cursor: "pointer",
          borderRadius: "50%",
          background: theme === "dark" ? "#2e2e2e" : "#ccc",
          color: "#fff",
          border: "none",
        }}
      >
        🌙
      </button>
    </div>
  );
}

