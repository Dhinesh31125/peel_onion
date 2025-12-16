import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LandingPage({ onLogin }) {
  const navigate = useNavigate();
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [showOtpField, setShowOtpField] = useState(false);
  const [error, setError] = useState('');

  const handleGetOtp = () => {
    if (!userId || !password) {
      setError('Please enter both User ID and Password');
      return;
    }
    if (userId.length !== 10) {
      setError('Please enter a valid 10-digit phone number');
      return;
    }
    setError('');
    setShowOtpField(true);
  };

  const handleLogin = () => {
    if (!otp) {
      setError('Please enter OTP');
      return;
    }
    if (otp.length !== 6) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }
    setError('');
    onLogin(userId);
    navigate('/home');
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 50%, #7e22ce 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    },
    logoContainer: {
      marginBottom: '40px',
      textAlign: 'center'
    },
    logo: {
      width: '120px',
      height: '120px',
      background: 'linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto',
      boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
      border: '4px solid #fff'
    },
    logoText: {
      fontSize: '48px',
      fontWeight: 'bold',
      color: '#1e3c72',
      textShadow: '2px 2px 4px rgba(0,0,0,0.1)'
    },
    titleText: {
      color: '#fff',
      fontSize: '28px',
      fontWeight: 'bold',
      marginTop: '20px',
      textShadow: '2px 2px 8px rgba(0,0,0,0.3)',
      letterSpacing: '1px'
    },
    subtitle: {
      color: '#e0e7ff',
      fontSize: '14px',
      marginTop: '8px',
      letterSpacing: '2px'
    },
    card: {
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(10px)',
      borderRadius: '20px',
      padding: '50px 40px',
      boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
      width: '100%',
      maxWidth: '450px',
      border: '1px solid rgba(255,255,255,0.2)'
    },
    cardTitle: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#1e3c72',
      marginBottom: '30px',
      textAlign: 'center',
      borderBottom: '3px solid #7e22ce',
      paddingBottom: '15px'
    },
    inputGroup: {
      marginBottom: '25px'
    },
    label: {
      display: 'block',
      marginBottom: '8px',
      color: '#374151',
      fontSize: '14px',
      fontWeight: '600',
      letterSpacing: '0.5px'
    },
    input: {
      width: '100%',
      padding: '14px 16px',
      borderRadius: '10px',
      border: '2px solid #e5e7eb',
      fontSize: '16px',
      boxSizing: 'border-box',
      transition: 'all 0.3s ease',
      outline: 'none',
      background: '#fff'
    },
    inputFocus: {
      border: '2px solid #7e22ce',
      boxShadow: '0 0 0 3px rgba(126,34,206,0.1)'
    },
    button: {
      width: '100%',
      padding: '16px',
      background: 'linear-gradient(135deg, #7e22ce 0%, #5b21b6 100%)',
      color: '#fff',
      border: 'none',
      borderRadius: '10px',
      fontSize: '16px',
      fontWeight: 'bold',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 15px rgba(126,34,206,0.4)',
      letterSpacing: '1px',
      textTransform: 'uppercase'
    },
    buttonHover: {
      transform: 'translateY(-2px)',
      boxShadow: '0 6px 20px rgba(126,34,206,0.6)'
    },
    error: {
      background: '#fee2e2',
      color: '#991b1b',
      padding: '12px',
      borderRadius: '8px',
      marginBottom: '20px',
      fontSize: '14px',
      border: '1px solid #fecaca',
      textAlign: 'center'
    },
    successMessage: {
      background: '#d1fae5',
      color: '#065f46',
      padding: '12px',
      borderRadius: '8px',
      marginBottom: '20px',
      fontSize: '14px',
      border: '1px solid #a7f3d0',
      textAlign: 'center'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.logoContainer}>
        <div style={styles.logo}>
          <span style={styles.logoText}>🛡️</span>
        </div>
        <h1 style={styles.titleText}>TN POLICE DEPARTMENT</h1>
        <p style={styles.subtitle}>SECURE ACCESS PORTAL</p>
      </div>

      <div style={styles.card}>
        <h2 style={styles.cardTitle}>Officer Login</h2>
        
        {error && <div style={styles.error}>{error}</div>}
        {showOtpField && !error && (
          <div style={styles.successMessage}>OTP sent to {userId}</div>
        )}

        {!showOtpField ? (
          <>
            <div style={styles.inputGroup}>
              <label style={styles.label}>User ID (Phone Number)</label>
              <input
                type="tel"
                placeholder="Enter 10-digit phone number"
                value={userId}
                onChange={(e) => setUserId(e.target.value.replace(/\D/g, '').slice(0, 10))}
                style={styles.input}
                maxLength="10"
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={styles.input}
              />
            </div>

            <button
              style={styles.button}
              onClick={handleGetOtp}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(126,34,206,0.6)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(126,34,206,0.4)';
              }}
            >
              Get OTP
            </button>
          </>
        ) : (
          <>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Enter OTP</label>
              <input
                type="text"
                placeholder="Enter 6-digit OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                style={styles.input}
                maxLength="6"
              />
            </div>

            <button
              style={styles.button}
              onClick={handleLogin}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(126,34,206,0.6)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(126,34,206,0.4)';
              }}
            >
              Login
            </button>
          </>
        )}
      </div>
    </div>
  );
}
