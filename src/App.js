import React, { useState, useEffect } from 'react';
import { initializeApp } from 'firebase/app';
import { getDatabase, ref, onValue, update } from 'firebase/database';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './App.css';

// Firebase configuration
const firebaseConfig = {
  databaseURL: "https://vanrakshak-902a8-default-rtdb.firebaseio.com"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Custom marker icons
const gunshotIcon = new L.Icon({
  iconUrl: 'data:image/svg+xml;base64,' + btoa(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#dc2626" width="24" height="24">
      <circle cx="12" cy="12" r="8" fill="#dc2626" stroke="white" stroke-width="2"/>
      <text x="12" y="16" text-anchor="middle" fill="white" font-size="12" font-weight="bold">!</text>
    </svg>
  `),
  iconSize: [24, 24],
  iconAnchor: [12, 12],
  popupAnchor: [0, -12]
});

const probableIcon = new L.Icon({
  iconUrl: 'data:image/svg+xml;base64,' + btoa(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#f59e0b" width="24" height="24">
      <circle cx="12" cy="12" r="8" fill="#f59e0b" stroke="white" stroke-width="2"/>
      <text x="12" y="16" text-anchor="middle" fill="white" font-size="12" font-weight="bold">?</text>
    </svg>
  `),
  iconSize: [24, 24],
  iconAnchor: [12, 12],
  popupAnchor: [0, -12]
});

function App() {
  const [alerts, setAlerts] = useState([]);
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mapCenter, setMapCenter] = useState([19.0760, 72.8777]); // Mumbai default

  useEffect(() => {
    console.log('🔥 Setting up Firebase listeners...');
    
    // Set a timeout to stop loading after 5 seconds
    const loadingTimeout = setTimeout(() => {
      console.log('⏰ Loading timeout reached');
      setLoading(false);
    }, 5000);

    // Listen to alerts
    const alertsRef = ref(database, 'alerts');
    console.log('📡 Connecting to alerts:', alertsRef.toString());
    
    const unsubscribeAlerts = onValue(alertsRef, (snapshot) => {
      console.log('🚨 Alerts data received:', snapshot.exists());
      clearTimeout(loadingTimeout);
      const data = snapshot.val();
      console.log('📊 Raw alerts data:', data);
      
      if (data) {
        const alertsList = Object.entries(data)
          .map(([key, value]) => ({ id: key, ...value }))
          .filter(alert => alert.location && alert.location.latitude && alert.location.longitude)
          .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        console.log('✅ Processed alerts:', alertsList.length);
        setAlerts(alertsList);
        
        // Set map center to latest alert location
        if (alertsList.length > 0) {
          const latest = alertsList[0];
          setMapCenter([latest.location.latitude, latest.location.longitude]);
          console.log('🗺️ Map center updated:', latest.location.latitude, latest.location.longitude);
        }
      } else {
        console.log('❌ No alerts data found');
        setAlerts([]);
      }
      setLoading(false);
    }, (error) => {
      console.error('🚨 Firebase alerts error:', error);
      clearTimeout(loadingTimeout);
      setLoading(false);
    });

    // Listen to devices
    const devicesRef = ref(database, 'devices');
    const unsubscribeDevices = onValue(devicesRef, (snapshot) => {
      console.log('📱 Devices data received:', snapshot.exists());
      const data = snapshot.val();
      if (data) {
        const devicesList = Object.entries(data).map(([key, value]) => ({ id: key, ...value }));
        console.log('✅ Devices found:', devicesList.length);
        setDevices(devicesList);
      } else {
        console.log('❌ No devices data found');
        setDevices([]);
      }
    }, (error) => {
      console.error('📱 Firebase devices error:', error);
    });

    return () => {
      clearTimeout(loadingTimeout);
      unsubscribeAlerts();
      unsubscribeDevices();
    };
  }, []);

  const markAsResolved = (alertId) => {
    const alertRef = ref(database, `alerts/${alertId}`);
    update(alertRef, { status: 'resolved' });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return '#22c55e';
      case 'offline': return '#ef4444';
      default: return '#f59e0b';
    }
  };

  if (loading) {
    return (
      <div className="App">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading Vanrakshak Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <header className="header">
        <div className="header-content">
          <h1>🛡️ Vanrakshak Security Dashboard</h1>
          <p>Real-time Gunshot Detection & Monitoring System</p>
        </div>
      </header>

      <main className="main-content">
        {/* Stats Section */}
        <section className="stats-section">
          <div className="stat-card">
            <h3>🚨 Total Alerts</h3>
            <span className="stat-number">{alerts.length}</span>
          </div>
          <div className="stat-card">
            <h3>📱 Active Devices</h3>
            <span className="stat-number">{devices.filter(d => d.status === 'online').length}</span>
          </div>
          <div className="stat-card">
            <h3>⚠️ Unresolved</h3>
            <span className="stat-number">{alerts.filter(a => a.status === 'unresolved').length}</span>
          </div>
        </section>

        {/* Map Section */}
        <section className="map-section">
          <h2>📍 Gunshot Detection Map</h2>
          <div className="map-container">
            {alerts.length > 0 ? (
              <MapContainer 
                center={mapCenter} 
                zoom={13} 
                style={{ height: '400px', width: '100%' }}
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                />
                {alerts.map((alert) => (
                  <Marker 
                    key={alert.id}
                    position={[alert.location.latitude, alert.location.longitude]}
                    icon={alert.event_type === 'gun_shot' ? gunshotIcon : probableIcon}
                  >
                    <Popup>
                      <div className="popup-content">
                        <h4>{alert.event_type?.replace('_', ' ').toUpperCase()}</h4>
                        <p><strong>Confidence:</strong> {(alert.confidence * 100).toFixed(1)}%</p>
                        <p><strong>Device:</strong> {alert.device_name}</p>
                        <p><strong>Time:</strong> {new Date(alert.timestamp).toLocaleString()}</p>
                        <p><strong>Location:</strong> {alert.location.latitude.toFixed(6)}, {alert.location.longitude.toFixed(6)}</p>
                        <p><strong>Status:</strong> <span className={`status ${alert.status}`}>{alert.status}</span></p>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            ) : (
              <div className="no-map-data">
                <p>🗺️ No location data available. Waiting for gunshot detections...</p>
              </div>
            )}
          </div>
        </section>

        {/* Alerts List */}
        <section className="alerts-section">
          <h2>🚨 Recent Alerts ({alerts.length})</h2>
          {alerts.length === 0 ? (
            <div className="no-alerts">
              <p>✅ No alerts detected. System is monitoring...</p>
            </div>
          ) : (
            <div className="alerts-list">
              {alerts.slice(0, 10).map((alert) => (
                <div key={alert.id} className={`alert-card ${alert.status}`}>
                  <div className="alert-header">
                    <div className="alert-title">
                      <span className={`priority-badge ${alert.event_type}`}>
                        {alert.event_type === 'gun_shot' ? '🔴 HIGH' : '🟡 MEDIUM'}
                      </span>
                      <h3>{alert.event_type?.replace('_', ' ').toUpperCase()}</h3>
                    </div>
                    <div className="alert-actions">
                      {alert.status === 'unresolved' && (
                        <button 
                          onClick={() => markAsResolved(alert.id)}
                          className="resolve-btn"
                        >
                          Mark Resolved
                        </button>
                      )}
                      <span className={`status-badge ${alert.status}`}>
                        {alert.status}
                      </span>
                    </div>
                  </div>
                  
                  <div className="alert-details">
                    <div className="detail-grid">
                      <div className="detail-item">
                        <span className="label">Device:</span>
                        <span className="value">{alert.device_name}</span>
                      </div>
                      <div className="detail-item">
                        <span className="label">Confidence:</span>
                        <span className="value">{(alert.confidence * 100).toFixed(1)}%</span>
                      </div>
                      <div className="detail-item">
                        <span className="label">Time:</span>
                        <span className="value">{new Date(alert.timestamp).toLocaleString()}</span>
                      </div>
                      <div className="detail-item">
                        <span className="label">Location:</span>
                        <span className="value">
                          {alert.location?.latitude?.toFixed(6)}, {alert.location?.longitude?.toFixed(6)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Device Status */}
        <section className="devices-section">
          <h2>📱 Detection Devices ({devices.length})</h2>
          <div className="devices-grid">
            {devices.map((device) => (
              <div key={device.id} className="device-card">
                <div className="device-header">
                  <h3>{device.name}</h3>
                  <span 
                    className="status-indicator"
                    style={{ backgroundColor: getStatusColor(device.status) }}
                  >
                    {device.status}
                  </span>
                </div>
                <div className="device-details">
                  <p><strong>Platform:</strong> {device.platform}</p>
                  <p><strong>Last Seen:</strong> {new Date(device.last_seen).toLocaleString()}</p>
                  <p><strong>Threshold:</strong> {(device.confidence_threshold * 100).toFixed(0)}%</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>Vanrakshak v1.0 - Real-time Security Monitoring System</p>
        <p>Last updated: {new Date().toLocaleString()}</p>
      </footer>
    </div>
  );
}

export default App;