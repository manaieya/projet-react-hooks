// src/App.jsx
import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import Exercice1 from "./pages/Exercice1";
import Exercice2 from "./pages/Exercice2";
import Exercice3 from "./pages/Exercice3";
import Exercice4 from "./pages/Exercice4";
import "./App.css";

function TitleUpdater() {
  const location = useLocation();

  useEffect(() => {
    const titles = {
      "/": "Accueil - TP Hooks",
      "/ex1": "Exercice 1 - useEffect",
      "/ex2": "Exercice 2 - useContext",
      "/ex3": "Exercice 3 - API et useEffect",
      "/ex4": "Exercice 4 - Application complète"
    };
    document.title = titles[location.pathname] || "TP React Hooks";
  }, [location]);

  return null;
}

function App() {
  return (
    <Router>
      <TitleUpdater />
      <nav className="navbar">
        <Link to="/ex1">Exercice 1</Link>
        <Link to="/ex2">Exercice 2</Link>
        <Link to="/ex3">Exercice 3</Link>
        <Link to="/ex4">Exercice 4</Link>
      </nav>

      <div className="content">
        <Routes>
          <Route path="/ex1" element={<Exercice1 />} />
          <Route path="/ex2" element={<Exercice2 />} />
          <Route path="/ex3" element={<Exercice3 />} />
          <Route path="/ex4" element={<Exercice4 />} />
          <Route path="*" element={<p>Bienvenue dans le TP React Hooks 👋</p>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
