import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import TroopDeployment from './pages/TroopDeployment';
import AlertManagement from './pages/AlertManagement';
import 'leaflet/dist/leaflet.css';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Sidebar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/deployment" element={<TroopDeployment />} />
            <Route path="/alerts" element={<AlertManagement />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
