import React from 'react';
import { NavLink } from 'react-router-dom';
import { Shield } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <Shield size={24} color="#050a09" />
        </div>
        <h2>Vanrakshak</h2>
      </div>
      
      <nav className="sidebar-nav">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          Dashboard
        </NavLink>
        
        <NavLink to="/deployment" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          Troop Deployment
        </NavLink>
        
        <NavLink to="/alerts" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          Alert Management
        </NavLink>
      </nav>
      
      <div className="sidebar-footer">
        <p>Status</p>
        <div className="status-indicator">
          <div className="status-dot"></div>
          <span>System Active</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
