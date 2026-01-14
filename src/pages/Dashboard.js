import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { database } from '../firebase';
import { ref, onValue } from 'firebase/database';
import { Shield, AlertTriangle, Radio, Bell, ChevronRight } from 'lucide-react';
import L from 'leaflet';
import './Dashboard.css';

const pulsingIcon = L.divIcon({
  className: 'pulsing-marker',
  html: '<div class="pulse-ring"></div><div class="pulse-dot"></div>',
  iconSize: [30, 30],
  iconAnchor: [15, 15]
});

const MapController = ({ center, zoom }) => {
  const map = useMap();
  
  useEffect(() => {
    if (center) {
      map.flyTo(center, zoom, {
        duration: 1.5,
        easeLinearity: 0.25
      });
    }
  }, [center, zoom, map]);
  
  return null;
};

const Dashboard = () => {
  const [alerts, setAlerts] = useState([]);
  const [devices, setDevices] = useState([]);
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [mapCenter, setMapCenter] = useState([19.0760, 72.8777]);
  const [mapZoom, setMapZoom] = useState(13);
  const [darkMap, setDarkMap] = useState(true);

  useEffect(() => {
    const alertsRef = ref(database, 'alerts');
    const devicesRef = ref(database, 'devices');

    onValue(alertsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const alertsList = Object.entries(data).map(([key, value]) => ({
          id: key,
          ...value
        })).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        setAlerts(alertsList);
        if (alertsList.length > 0 && !selectedAlert) {
          const firstAlert = alertsList[0];
          setSelectedAlert(firstAlert);
          setMapCenter([firstAlert.location.latitude, firstAlert.location.longitude]);
          setMapZoom(15);
        }
      }
    });

    onValue(devicesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const devicesList = Object.entries(data).map(([key, value]) => ({
          id: key,
          ...value
        }));
        setDevices(devicesList);
      }
    });
  }, []);

  const unresolvedCount = alerts.filter(a => a.status === 'unresolved').length;
  const ongoingCount = alerts.filter(a => a.status === 'ongoing').length;
  const onlineDevices = devices.filter(d => d.status === 'online').length;

  const getStatusColor = (status) => {
    if (status === 'resolved') return 'emerald';
    if (status === 'ongoing') return 'amber';
    return 'rose';
  };

  const handleAlertClick = (alert) => {
    setSelectedAlert(alert);
    setMapCenter([alert.location.latitude, alert.location.longitude]);
    setMapZoom(15);
  };

  return (
    <div className="dashboard-new">
      <div className="dashboard-header">
        <div>
          <h2>Guardian Overview</h2>
          <p>Real-time forest monitoring & acoustic surveillance</p>
        </div>
        <div className="coordinates">
          SEC_COORD: 19.0760° N, 72.8777° E
        </div>
      </div>

      <div className="stats-grid-new">
        <StatCard label="Unresolved" value={unresolvedCount} icon={<Bell />} color="rose" />
        <StatCard label="Ongoing" value={ongoingCount} icon={<AlertTriangle />} color="amber" />
        <StatCard label="Sensors" value={`${onlineDevices}/${devices.length}`} icon={<Radio />} color="emerald" />
        <StatCard label="Total Log" value={alerts.length} icon={<Shield />} color="blue" />
      </div>

      <div className="main-interface">
        <div className="map-section-new">
          <div className="map-badge">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            LIVE LOCATION MAP
          </div>
          <button 
            onClick={() => setDarkMap(!darkMap)}
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              zIndex: 1000,
              padding: '8px 16px',
              background: 'rgba(11, 29, 26, 0.8)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              borderRadius: '8px',
              color: '#10b981',
              fontSize: '13px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            {darkMap ? '☀️ Light' : '🌙 Dark'}
          </button>
          <MapContainer 
            center={mapCenter}
            zoom={mapZoom}
            className="map-container-new"
          >
            <TileLayer
              url={darkMap 
                ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              }
              attribution='&copy; OpenStreetMap'
            />
            <MapController center={mapCenter} zoom={mapZoom} />
            {selectedAlert && (
              <Marker 
                position={[selectedAlert.location.latitude, selectedAlert.location.longitude]}
                icon={pulsingIcon}
              >
                <Popup>
                  <strong>{selectedAlert.event_type.replace('_', ' ').toUpperCase()}</strong><br/>
                  Device: {selectedAlert.device_name}<br/>
                  Confidence: {(selectedAlert.confidence * 100).toFixed(1)}%<br/>
                  Time: {new Date(selectedAlert.timestamp).toLocaleString()}
                </Popup>
              </Marker>
            )}
          </MapContainer>
        </div>

        <div className="alert-feed">
          <h3 className="feed-title">
            Recent Activity 
            <div className="title-line" />
          </h3>
          <div className="feed-list">
            {alerts.slice(0, 10).map(alert => (
              <AlertItem 
                key={alert.id}
                title={alert.event_type.replace('_', ' ').toUpperCase()}
                status={alert.status}
                time={new Date(alert.timestamp).toLocaleTimeString()}
                conf={`${(alert.confidence * 100).toFixed(1)}%`}
                color={getStatusColor(alert.status)}
                onClick={() => handleAlertClick(alert)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, icon, color }) => (
  <div className={`stat-card-new stat-${color}`}>
    <div className="stat-header">
      <div className={`stat-icon icon-${color}`}>{icon}</div>
      <ChevronRight size={16} className="stat-chevron" />
    </div>
    <p className="stat-value">{value}</p>
    <p className="stat-label">{label}</p>
  </div>
);

const AlertItem = ({ title, status, time, conf, color, onClick }) => (
  <div className={`alert-item-new alert-${color}`} onClick={onClick}>
    <div className="alert-item-header">
      <span className={`alert-badge badge-${color}`}>{status}</span>
      <span className="alert-time">{time}</span>
    </div>
    <h4 className="alert-title">{title}</h4>
    <div className="alert-progress">
      <div className="progress-bar">
        <div className={`progress-fill fill-${color}`} style={{ width: conf }} />
      </div>
      <span className="progress-text">{conf}</span>
    </div>
  </div>
);

export default Dashboard;
