import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HeaderNavbar from './components/HeaderNavbar';
import Home from './pages/Home';
import MenuManagement from './pages/MenuManagement';

function App() {
  return (
    <Router>
      {/* Reusable Global Navigation Component */}
      <HeaderNavbar />
      
      {/* Dynamic Route Screen Swapping Matrix Controller */}
      <Routes>
        {/* Main Consumer Landing Page Route */}
        <Route path="/" element={<Home />} />
        
        {/* Dedicated Admin Management and Queue Route */}
        <Route path="/admin" element={<MenuManagement />} />
      </Routes>
    </Router>
  );
}

export default App;
