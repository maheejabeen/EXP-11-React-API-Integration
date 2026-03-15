import React, { useEffect, useState } from 'react';

const initials = (name) =>
  name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();

const LocalUserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/users.json')
      .then(res => { if (!res.ok) throw new Error('Failed to load users.json'); return res.json(); })
      .then(data => { setUsers(data); setLoading(false); })
      .catch(err => { setError(err.message); setLoading(false); });
  }, []);

  if (loading) return (
    <div className="loading-wrap">
      <div className="spinner" />
      Loading local users…
    </div>
  );

  if (error) return (
    <div className="error-banner">
      <span className="error-icon">⚠️</span> {error}
    </div>
  );

  return (
    <div className="page-section">
      <div className="section-header">
        <h2 className="section-title">
          Local Users
          <span className="section-badge">{users.length} records</span>
        </h2>
      </div>

      <div className="card-grid">
        {users.map(user => (
          <div className="user-card" key={user.id}>
            <div className="avatar">{initials(user.name)}</div>
            <div className="card-info">
              <div className="card-name">{user.name}</div>
              <div className="card-meta">
                <span>✉️ {user.email}</span>
                <span>📞 {user.phone}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LocalUserList;
