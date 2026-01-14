import React, { useState, useEffect } from 'react';
import { database } from '../firebase';
import { ref, onValue, update, remove } from 'firebase/database';
import { Filter, CheckCircle, Trash2 } from 'lucide-react';
import ConfirmModal from '../components/ConfirmModal';
import './AlertManagement.css';

const AlertManagement = () => {
  const [alerts, setAlerts] = useState([]);
  const [filter, setFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [alertToDelete, setAlertToDelete] = useState(null);

  useEffect(() => {
    const alertsRef = ref(database, 'alerts');
    onValue(alertsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const alertsList = Object.entries(data).map(([key, value]) => ({
          id: key,
          ...value
        })).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        setAlerts(alertsList);
      }
    });
  }, []);

  const updateStatus = (alertId, newStatus) => {
    const alertRef = ref(database, `alerts/${alertId}`);
    update(alertRef, { status: newStatus });
  };

  const handleDeleteClick = (alert) => {
    setAlertToDelete(alert);
    setModalOpen(true);
  };

  const confirmDelete = () => {
    if (alertToDelete) {
      const alertRef = ref(database, `alerts/${alertToDelete.id}`);
      remove(alertRef);
      setModalOpen(false);
      setAlertToDelete(null);
    }
  };

  const cancelDelete = () => {
    setModalOpen(false);
    setAlertToDelete(null);
  };

  const filteredAlerts = filter === 'all' 
    ? alerts 
    : alerts.filter(a => a.status === filter);

  return (
    <div className="alert-management-glass">
      <div className="page-header-glass">
        <div>
          <h2>Alert Management</h2>
          <p>Monitor, manage, and resolve security incidents</p>
        </div>
        <div className="header-stats">
          <Filter size={20} />
          <span>{filteredAlerts.length} Alerts</span>
        </div>
      </div>

      <div className="filter-bar-glass">
        <button 
          className={filter === 'all' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('all')}
        >
          All ({alerts.length})
        </button>
        <button 
          className={filter === 'unresolved' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('unresolved')}
        >
          Unresolved ({alerts.filter(a => a.status === 'unresolved').length})
        </button>
        <button 
          className={filter === 'ongoing' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('ongoing')}
        >
          Ongoing ({alerts.filter(a => a.status === 'ongoing').length})
        </button>
        <button 
          className={filter === 'resolved' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('resolved')}
        >
          Resolved ({alerts.filter(a => a.status === 'resolved').length})
        </button>
      </div>

      <div className="table-container-glass">
        <table className="alerts-table-glass">
          <thead>
            <tr>
              <th>EVENT TYPE</th>
              <th>DEVICE</th>
              <th>TIMESTAMP</th>
              <th>CONFIDENCE</th>
              <th>STATUS</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {filteredAlerts.map(alert => (
              <tr key={alert.id} className="table-row-glass">
                <td className="event-cell">
                  <div className="event-type">
                    {alert.event_type.replace('_', ' ').toUpperCase()}
                  </div>
                </td>
                <td className="device-cell">{alert.device_name}</td>
                <td className="time-cell mono">{new Date(alert.timestamp).toLocaleString()}</td>
                <td className="confidence-cell">
                  <div className="confidence-bar-container">
                    <div 
                      className="confidence-bar-fill" 
                      style={{ width: `${alert.confidence * 100}%` }}
                    />
                  </div>
                  <span className="confidence-text">{(alert.confidence * 100).toFixed(1)}%</span>
                </td>
                <td>
                  <span className={`status-badge-table badge-${alert.status}`}>
                    {alert.status}
                  </span>
                </td>
                <td className="actions-cell">
                  {alert.status === 'ongoing' && (
                    <button 
                      className="action-btn resolve-btn"
                      onClick={() => updateStatus(alert.id, 'resolved')}
                    >
                      <CheckCircle size={14} />
                      Resolve
                    </button>
                  )}
                  {alert.status === 'resolved' && (
                    <button 
                      className="action-btn delete-btn"
                      onClick={() => handleDeleteClick(alert)}
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ConfirmModal
        isOpen={modalOpen}
        onClose={cancelDelete}
        onConfirm={confirmDelete}
        title="Delete Alert?"
        message={`Are you sure you want to permanently delete this ${alertToDelete?.event_type?.replace('_', ' ')} alert? This action cannot be undone.`}
      />
    </div>
  );
};

export default AlertManagement;
