import React, { useState, useEffect } from 'react';
import { database } from '../firebase';
import { ref, onValue, update } from 'firebase/database';
import { Users, MapPin, Battery, Activity } from 'lucide-react';
import './TroopDeployment.css';

const TroopDeployment = () => {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const alertsRef = ref(database, 'alerts');
    onValue(alertsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const alertsList = Object.entries(data).map(([key, value]) => ({
          id: key,
          ...value
        })).filter(a => a.status !== 'resolved').sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        setAlerts(alertsList);
      }
    });
  }, []);

  const deployTroops = (alertId) => {
    const alertRef = ref(database, `alerts/${alertId}`);
    update(alertRef, { status: 'ongoing' });
  };

  return (
    <div className="troop-deployment-glass">
      <div className="page-header-glass">
        <div>
          <h2>Troop Deployment</h2>
          <p>Strategic response coordination & resource allocation</p>
        </div>
        <div className="header-stats">
          <Users size={20} />
          <span>{alerts.length} Active Incidents</span>
        </div>
      </div>

      <div className="troops-grid">
        {alerts.length === 0 ? (
          <div className="empty-state">
            <Activity size={48} className="empty-icon" />
            <p>No active incidents requiring deployment</p>
          </div>
        ) : (
          alerts.map(alert => (
            <div key={alert.id} className="troop-card">
              <div className="troop-header">
                <div className="troop-title">
                  <div className={`status-dot status-${alert.status}`}></div>
                  <h3>{alert.event_type.replace('_', ' ').toUpperCase()}</h3>
                </div>
                <span className={`status-badge-troop badge-${alert.status}`}>
                  {alert.status}
                </span>
              </div>

              <div className="troop-details">
                <div className="detail-row">
                  <MapPin size={14} className="detail-icon" />
                  <span className="detail-label">Device:</span>
                  <span className="detail-value">{alert.device_name}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Location:</span>
                  <span className="detail-value mono">
                    {alert.location.latitude.toFixed(4)}°N, {alert.location.longitude.toFixed(4)}°E
                  </span>
                </div>
                <div className="detail-row">
                  <Battery size={14} className="detail-icon" />
                  <span className="detail-label">Confidence:</span>
                  <span className="detail-value">{(alert.confidence * 100).toFixed(1)}%</span>
                </div>
                <div className="detail-row">
                  <Activity size={14} className="detail-icon" />
                  <span className="detail-label">Time:</span>
                  <span className="detail-value">{new Date(alert.timestamp).toLocaleString()}</span>
                </div>
              </div>

              <button 
                className="deploy-button"
                onClick={() => deployTroops(alert.id)}
                disabled={alert.status === 'ongoing'}
              >
                {alert.status === 'ongoing' ? '✓ Troops Deployed' : 'Send Troops'}
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TroopDeployment;
