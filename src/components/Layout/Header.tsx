import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Bell, User, LogOut } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

export const Header: React.FC = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="app-header">
      <div className="header-content">
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
          <div className="logo-small">
            <MapPin />
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: '700', color: '#111827' }}>TravelPlanner</span>
        </Link>

        {/* Navigation */}
        <nav className="header-nav">
          <Link to="/groups" style={{ whiteSpace: 'nowrap' }}>Viagens</Link>
          <Link to="/explore" style={{ whiteSpace: 'nowrap' }}>Explorar</Link>
        </nav>

        {/* User Actions */}
        <div className="header-actions">
          {/* Notifications */}
          <button style={{ padding: '0.5rem', color: '#6b7280', background: 'none', border: 'none', cursor: 'pointer' }}>
            <Bell size={20} />
          </button>

          {/* User Menu */}
          <div className="user-menu">
            {user?.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                className="user-avatar"
              />
            ) : (
              <div className="user-avatar">
                <User size={16} />
              </div>
            )}
            <span style={{ fontSize: '0.875rem', fontWeight: '500', color: '#374151' }}>
              {user?.name}
            </span>
            <button
              onClick={handleLogout}
              style={{ 
                padding: '0.5rem', 
                color: '#6b7280', 
                background: 'none', 
                border: 'none', 
                cursor: 'pointer',
                marginLeft: '0.5rem'
              }}
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};