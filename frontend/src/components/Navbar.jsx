import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Navbar({ userId, onLogout }) {
  const navigate = useNavigate();

  const styles = {
    navbar: {
      background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
      padding: '16px 30px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      borderBottom: '3px solid #7e22ce'
    },
    leftSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px'
    },
    logo: {
      fontSize: '32px'
    },
    appName: {
      color: '#fff',
      fontSize: '24px',
      fontWeight: 'bold',
      letterSpacing: '1px',
      textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
    },
    rightSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '25px'
    },
    navLink: {
      color: '#fff',
      textDecoration: 'none',
      fontSize: '16px',
      fontWeight: '600',
      cursor: 'pointer',
      padding: '8px 16px',
      borderRadius: '8px',
      transition: 'all 0.3s ease',
      background: 'rgba(255,255,255,0.1)',
      border: '1px solid transparent'
    },
    navLinkHover: {
      background: 'rgba(255,255,255,0.2)',
      border: '1px solid rgba(255,255,255,0.3)',
      transform: 'translateY(-2px)'
    },
    userId: {
      color: '#ffd700',
      fontSize: '16px',
      fontWeight: 'bold',
      padding: '8px 16px',
      background: 'rgba(255,215,0,0.1)',
      borderRadius: '8px',
      border: '1px solid rgba(255,215,0,0.3)'
    },
    logoutButton: {
      background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
      color: '#fff',
      border: 'none',
      padding: '10px 20px',
      borderRadius: '8px',
      fontSize: '16px',
      fontWeight: 'bold',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 10px rgba(220,38,38,0.4)'
    },
    logoutButtonHover: {
      transform: 'translateY(-2px)',
      boxShadow: '0 6px 15px rgba(220,38,38,0.6)'
    }
  };

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.leftSection}>
        <div style={styles.logo}>🛡️</div>
        <div style={styles.appName}>TOR-Unveil</div>
      </div>

      <div style={styles.rightSection}>
        <a
          style={styles.navLink}
          onClick={() => navigate('/home')}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
            e.currentTarget.style.border = '1px solid rgba(255,255,255,0.3)';
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
            e.currentTarget.style.border = '1px solid transparent';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          Home
        </a>

        <div style={styles.userId}>{userId}</div>

        <a
          style={styles.navLink}
          onClick={() => navigate('/history')}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
            e.currentTarget.style.border = '1px solid rgba(255,255,255,0.3)';
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
            e.currentTarget.style.border = '1px solid transparent';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          History
        </a>

        <button
          style={styles.logoutButton}
          onClick={handleLogout}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 6px 15px rgba(220,38,38,0.6)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 10px rgba(220,38,38,0.4)';
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
