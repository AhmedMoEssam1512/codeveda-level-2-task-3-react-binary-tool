import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './components/Landing';
import Calculator from './components/Calculator';
import Converter from './components/Converter';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/calculator" element={<Calculator />} />
        <Route path="/converter" element={<Converter />} />
      </Routes>
    </Router>
  );
}

export default App;