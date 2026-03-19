import React from 'react';
import { Link } from 'react-router-dom';

function Landing() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>🔢 Binary Tools App</h1>
        <p>Level 2 Task 3 - Codveda Internship</p>
      </header>

      <main className="app-main">
        <div className="cards-container">
          <div className="tool-card calculator-card">
            <div className="card-icon">🧮</div>
            <h2>CALCULATOR</h2>
            <p>Perform binary math operations</p>
            <Link to="/calculator" className="launch-btn">
              Launch Calculator →
            </Link>
          </div>

          <div className="tool-card converter-card">
            <div className="card-icon">🔢</div>
            <h2>CONVERTER</h2>
            <p>Convert between number systems</p>
            <Link to="/converter" className="launch-btn">
              Launch Converter →
            </Link>
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <p>Built with React | Ahmed Mohamed Essam Ahmed</p>
      </footer>
    </div>
  );
}

export default Landing;