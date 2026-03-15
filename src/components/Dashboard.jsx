import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import LocalUserList from './LocalUserList';
import UserList from './UserList';
import FakePostList from './FakePostList';
import '../App.css';

const Dashboard = () => (
  <Router>
    <nav className="top-nav">
      <div className="nav-inner">
        <span className="nav-brand">⚡ React API Integration</span>
        <div className="nav-links">
          <NavLink to="/local" className={({ isActive }) => isActive ? 'active' : ''}>
            Local Users
          </NavLink>
          <NavLink to="/users-api" className={({ isActive }) => isActive ? 'active' : ''}>
            Users API
          </NavLink>
          <NavLink to="/fake-api" className={({ isActive }) => isActive ? 'active' : ''}>
            Fake Posts
          </NavLink>
        </div>
      </div>
    </nav>

    <div className="app-shell">
      <Routes>
        <Route path="/local" element={<LocalUserList />} />
        <Route path="/users-api" element={<UserList />} />
        <Route path="/fake-api" element={<FakePostList />} />
        <Route path="*" element={
          <div className="empty-state" style={{ paddingTop: 80 }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>👋</div>
            <p style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 6 }}>Welcome to React API Integration</p>
            <p>Select a section from the navigation above to get started.</p>
          </div>
        } />
      </Routes>
    </div>
  </Router>
);

export default Dashboard;
