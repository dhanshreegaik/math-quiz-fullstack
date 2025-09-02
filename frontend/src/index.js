
import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Quiz from "./Quiz";
import Skipped from "./Skipped";
import Results from "./Results";
import "./styles.css";

function App(){
  return (
    <Router>
      <nav className="navbar">
        <h1 style={{fontWeight:900}}>⚡ Quiz Battle</h1>
        <div>
          <Link to="/">🎮 Play</Link>
          <Link to="/skipped">📜 Skipped</Link>
          <Link to="/results">🏆 Leaderboard</Link>
        </div>
      </nav>
      <div className="container">
        <Routes>
          <Route path="/" element={<Quiz/>}/>
          <Route path="/skipped" element={<Skipped/>}/>
          <Route path="/results" element={<Results/>}/>
        </Routes>
      </div>
    </Router>
  );
}

const root = createRoot(document.getElementById("root"));
root.render(<App/>);
