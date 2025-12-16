import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';

export default function HomePage({ userId, onLogout, onAnalyze }) {
  const navigate = useNavigate();
  const [suspectId, setSuspectId] = useState('');
  const [file, setFile] = useState(null);

  const handleAnalyzeText = () => {
    if (!suspectId) {
      alert('Please enter a Suspect ID');
      return;
    }

    const mockData = {
      type: 'text',
      sourceId: suspectId,
      timestamp: new Date().toISOString(),
      log: `Processing Suspect ID: ${suspectId}\nInitiating TOR traffic analysis...\nConnecting to network monitoring system...\nAnalyzing encrypted packets...\nTracing path through TOR nodes...\nAnalysis complete.`,
      torPath: {
        entryASN: 'AS13335 - Cloudflare Inc.',
        exitASN: 'AS15169 - Google LLC',
        confidenceScores: [
          { node: 'Entry Node', confidence: 92 },
          { node: 'Middle Node 1', confidence: 87 },
          { node: 'Middle Node 2', confidence: 85 },
          { node: 'Exit Node', confidence: 90 }
        ]
      },
      riskAssessment: {
        confidenceScore: 88,
        riskLevel: 'High'
      },
      torNodes: [
        { nodeId: 'Entry-001', location: 'Germany', ip: '192.168.45.12', timestamp: '2024-12-15 10:23:45', status: 'Active' },
        { nodeId: 'Middle-023', location: 'Netherlands', ip: '172.16.89.34', timestamp: '2024-12-15 10:23:47', status: 'Active' },
        { nodeId: 'Middle-067', location: 'France', ip: '10.45.78.90', timestamp: '2024-12-15 10:23:49', status: 'Active' },
        { nodeId: 'Exit-198', location: 'Sweden', ip: '203.45.12.76', timestamp: '2024-12-15 10:23:52', status: 'Active' }
      ]
    };

    onAnalyze(mockData);
    navigate('/visualization');
  };

  const handleAnalyzeFile = () => {
    if (!file) {
      alert('Please upload a PCAP/Network Log file');
      return;
    }

    const mockData = {
      type: 'file',
      sourceId: file.name,
      timestamp: new Date().toISOString(),
      log: `Processing file: ${file.name}\nFile size: ${(file.size / 1024).toFixed(2)} KB\nParsing PCAP data...\nExtracting network packets...\nIdentifying TOR traffic patterns...\nAnalyzing connection metadata...\nMapping network topology...\nAnalysis complete.`,
      torPath: {
        entryASN: 'AS8075 - Microsoft Corporation',
        exitASN: 'AS16509 - Amazon.com Inc.',
        confidenceScores: [
          { node: 'Entry Node', confidence: 95 },
          { node: 'Middle Node 1', confidence: 91 },
          { node: 'Middle Node 2', confidence: 89 },
          { node: 'Exit Node', confidence: 93 }
        ]
      },
      riskAssessment: {
        confidenceScore: 92,
        riskLevel: 'Critical'
      },
      torNodes: [
        { nodeId: 'Entry-045', location: 'USA', ip: '198.51.100.23', timestamp: '2024-12-15 11:15:30', status: 'Active' },
        { nodeId: 'Middle-089', location: 'Canada', ip: '192.0.2.45', timestamp: '2024-12-15 11:15:32', status: 'Active' },
        { nodeId: 'Middle-134', location: 'UK', ip: '203.0.113.67', timestamp: '2024-12-15 11:15:34', status: 'Active' },
        { nodeId: 'Exit-276', location: 'Japan', ip: '198.51.100.89', timestamp: '2024-12-15 11:15:37', status: 'Active' }
      ]
    };

    onAnalyze(mockData);
    navigate('/visualization');
  };

  const handleClearText = () => {
    setSuspectId('');
  };

  const handleClearFile = () => {
    setFile(null);
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f0f9ff 0%, #e0e7ff 100%)',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    },
    content: {
      padding: '50px 20px',
      maxWidth: '1200px',
      margin: '0 auto'
    },
    header: {
      textAlign: 'center',
      marginBottom: '50px'
    },
    iconWrapper: {
      fontSize: '64px',
      marginBottom: '15px'
    },
    title: {
      fontSize: '36px',
      fontWeight: 'bold',
      color: '#1e3c72',
      marginBottom: '10px',
      textShadow: '2px 2px 4px rgba(0,0,0,0.1)'
    },
    cardsContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))',
      gap: '40px',
      marginTop: '40px'
    },
    card: {
      background: '#fff',
      borderRadius: '20px',
      padding: '40px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
      border: '2px solid #e5e7eb',
      transition: 'all 0.3s ease'
    },
    cardHover: {
      transform: 'translateY(-5px)',
      boxShadow: '0 15px 50px rgba(0,0,0,0.15)'
    },
    cardTitle: {
      fontSize: '20px',
      fontWeight: 'bold',
      color: '#1e3c72',
      marginBottom: '25px',
      paddingBottom: '15px',
      borderBottom: '3px solid #7e22ce'
    },
    inputGroup: {
      marginBottom: '25px'
    },
    label: {
      display: 'block',
      marginBottom: '10px',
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
      outline: 'none'
    },
    fileInput: {
      width: '100%',
      padding: '14px 16px',
      borderRadius: '10px',
      border: '2px dashed #7e22ce',
      fontSize: '14px',
      boxSizing: 'border-box',
      background: '#f9fafb',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    buttonGroup: {
      display: 'flex',
      gap: '15px',
      marginTop: '30px'
    },
    analyzeButton: {
      flex: 1,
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
      textTransform: 'uppercase',
      letterSpacing: '1px'
    },
    clearButton: {
      padding: '16px 24px',
      background: '#fff',
      color: '#dc2626',
      border: '2px solid #dc2626',
      borderRadius: '10px',
      fontSize: '16px',
      fontWeight: 'bold',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      textTransform: 'uppercase',
      letterSpacing: '1px'
    },
    fileInfo: {
      marginTop: '10px',
      padding: '12px',
      background: '#d1fae5',
      borderRadius: '8px',
      fontSize: '14px',
      color: '#065f46',
      border: '1px solid #a7f3d0'
    }
  };

  return (
    <div style={styles.container}>
      <Navbar userId={userId} onLogout={onLogout} />

      <div style={styles.content}>
        <div style={styles.header}>
          <div style={styles.iconWrapper}>🔍</div>
          <h1 style={styles.title}>Input Source</h1>
        </div>

        <div style={styles.cardsContainer}>
          {/* First Card - Suspect ID Input */}
          <div
            style={styles.card}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 15px 50px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 10px 40px rgba(0,0,0,0.1)';
            }}
          >
            <h2 style={styles.cardTitle}>Text-Based Analysis</h2>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Enter the Suspect ID</label>
              <input
                type="text"
                placeholder="Enter Suspect ID (e.g., SUS-2024-001)"
                value={suspectId}
                onChange={(e) => setSuspectId(e.target.value)}
                style={styles.input}
              />
            </div>

            <div style={styles.buttonGroup}>
              <button
                style={styles.analyzeButton}
                onClick={handleAnalyzeText}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(126,34,206,0.6)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(126,34,206,0.4)';
                }}
              >
                Analyze Traffic
              </button>
              <button
                style={styles.clearButton}
                onClick={handleClearText}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#dc2626';
                  e.currentTarget.style.color = '#fff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#fff';
                  e.currentTarget.style.color = '#dc2626';
                }}
              >
                Clear
              </button>
            </div>
          </div>

          {/* Second Card - File Upload */}
          <div
            style={styles.card}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 15px 50px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 10px 40px rgba(0,0,0,0.1)';
            }}
          >
            <h2 style={styles.cardTitle}>File-Based Analysis</h2>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Upload PCAP/Network Logs</label>
              <input
                type="file"
                accept=".pcap,.pcapng,.log,.txt"
                onChange={(e) => setFile(e.target.files[0])}
                style={styles.fileInput}
              />
              {file && (
                <div style={styles.fileInfo}>
                  📄 Selected: {file.name} ({(file.size / 1024).toFixed(2)} KB)
                </div>
              )}
            </div>

            <div style={styles.buttonGroup}>
              <button
                style={styles.analyzeButton}
                onClick={handleAnalyzeFile}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(126,34,206,0.6)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(126,34,206,0.4)';
                }}
              >
                Analyze Traffic
              </button>
              <button
                style={styles.clearButton}
                onClick={handleClearFile}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#dc2626';
                  e.currentTarget.style.color = '#fff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#fff';
                  e.currentTarget.style.color = '#dc2626';
                }}
              >
                Clear
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
