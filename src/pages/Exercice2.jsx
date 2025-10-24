import React from "react";
import ThemeProvider from "../components/ThemeContext";
import ThemeToggle from "../components/ThemeToggle";

export default function Exercice2() {
  return (
    <ThemeProvider>
      <h1>Exercice 2 : useContext</h1>
      <ThemeToggle />
    </ThemeProvider>
  );
}
