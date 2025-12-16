import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';

export default function VisualizationPage({ userId, onLogout, data }) {
  const navigate = useNavigate();

  const handleExport = () => {
    const exportData = JSON.stringify(data, null, 2);
    const blob = new Blob([exportData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tor-analysis-${data.sourceId}-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f0f9ff 0%, #e0e7ff 100%)',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    },
    content: {
      padding: '40px 20px',
      maxWidth: '1400px',
      margin: '0 auto'
    },
    header: {
      textAlign: 'center',
      marginBottom: '40px'
    },
    title: {
      fontSize: '32px',
      fontWeight: 'bold',
      color: '#1e3c72',
      marginBottom: '10px'
    },
    subtitle: {
      fontSize: '16px',
      color: '#6b7280'
    },
    logSection: {
      background: '#1e293b',
      borderRadius: '15px',
      padding: '25px',
      marginBottom: '40px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
      border: '2px solid #334155'
    },
    logTitle: {
      color: '#fff',
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '15px',
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    },
    logContent: {
      background: '#0f172a',
      padding: '20px',
      borderRadius: '10px',
      color: '#10b981',
      fontFamily: "'Courier New', monospace",
      fontSize: '14px',
      lineHeight: '1.8',
      whiteSpace: 'pre-wrap',
      border: '1px solid #1e293b'
    },
    mainContainer: {
      background: '#fff',
      borderRadius: '20px',
      padding: '40px',
      marginBottom: '30px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
      border: '2px solid #e5e7eb'
    },
    containerTitle: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#1e3c72',
      marginBottom: '30px',
      paddingBottom: '15px',
      borderBottom: '3px solid #7e22ce'
    },
    gridContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
      gap: '30px',
      marginBottom: '40px'
    },
    subContainer: {
      background: 'linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)',
      borderRadius: '15px',
      padding: '30px',
      border: '2px solid #e9d5ff',
      boxShadow: '0 4px 15px rgba(126,34,206,0.1)'
    },
    subTitle: {
      fontSize: '20px',
      fontWeight: 'bold',
      color: '#5b21b6',
      marginBottom: '20px',
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    },
    pathInfo: {
      marginBottom: '20px'
    },
    infoLabel: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#6b7280',
      marginBottom: '5px'
    },
    infoValue: {
      fontSize: '16px',
      color: '#1e3c72',
      fontWeight: 'bold',
      padding: '10px',
      background: '#fff',
      borderRadius: '8px',
      border: '1px solid #e5e7eb'
    },
    chartContainer: {
      marginTop: '25px'
    },
    barChart: {
      display: 'flex',
      flexDirection: 'column',
      gap: '15px'
    },
    barItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px'
    },
    barLabel: {
      minWidth: '120px',
      fontSize: '14px',
      fontWeight: '600',
      color: '#374151'
    },
    barWrapper: {
      flex: 1,
      background: '#e5e7eb',
      borderRadius: '10px',
      height: '30px',
      position: 'relative',
      overflow: 'hidden'
    },
    barFill: {
      height: '100%',
      background: 'linear-gradient(135deg, #7e22ce 0%, #5b21b6 100%)',
      borderRadius: '10px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'flex-end',
      paddingRight: '10px',
      transition: 'width 1s ease'
    },
    barValue: {
      color: '#fff',
      fontWeight: 'bold',
      fontSize: '13px'
    },
    riskBox: {
      padding: '25px',
      borderRadius: '12px',
      marginBottom: '20px'
    },
    riskLabelText: {
      fontSize: '14px',
      fontWeight: '600',
      marginBottom: '8px'
    },
    riskValueText: {
      fontSize: '28px',
      fontWeight: 'bold'
    },
    nodesSection: {
      background: '#fff',
      borderRadius: '20px',
      padding: '40px',
      marginBottom: '30px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
      border: '2px solid #e5e7eb'
    },
    nodesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      gap: '20px',
      marginTop: '20px'
    },
    nodeCard: {
      background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
      borderRadius: '12px',
      padding: '20px',
      border: '2px solid #bae6fd',
      transition: 'all 0.3s ease'
    },
    nodeCardHover: {
      transform: 'translateY(-3px)',
      boxShadow: '0 8px 20px rgba(0,0,0,0.1)'
    },
    nodeHeader: {
      fontSize: '16px',
      fontWeight: 'bold',
      color: '#0c4a6e',
      marginBottom: '15px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    nodeInfo: {
      fontSize: '13px',
      color: '#374151',
      marginBottom: '8px',
      display: 'flex',
      justifyContent: 'space-between'
    },
    nodeLabel: {
      fontWeight: '600'
    },
    nodeValue: {
      color: '#0c4a6e',
      fontWeight: 'bold'
    },
    buttonGroup: {
      display: 'flex',
      gap: '20px',
      justifyContent: 'center',
      marginTop: '40px'
    },
    button: {
      padding: '16px 40px',
      borderRadius: '12px',
      fontSize: '16px',
      fontWeight: 'bold',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      border: 'none',
      textTransform: 'uppercase',
      letterSpacing: '1px'
    },
    newAnalysisButton: {
      background: 'linear-gradient(135deg, #7e22ce 0%, #5b21b6 100%)',
      color: '#fff',
      boxShadow: '0 4px 15px rgba(126,34,206,0.4)'
    },
    exportButton: {
      background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
      color: '#fff',
      boxShadow: '0 4px 15px rgba(5,150,105,0.4)'
    }
  };

  const getRiskColor = (riskLevel) => {
    switch(riskLevel) {
      case 'Critical':
        return { background: '#fee2e2', color: '#991b1b' };
      case 'High':
        return { background: '#fed7aa', color: '#9a3412' };
      case 'Medium':
        return { background: '#fef3c7', color: '#92400e' };
      case 'Low':
        return { background: '#d1fae5', color: '#065f46' };
      default:
        return { background: '#e5e7eb', color: '#374151' };
    }
  };

  const riskColors = getRiskColor(data?.riskAssessment?.riskLevel);

  return (
    <div style={styles.container}>
      <Navbar userId={userId} onLogout={onLogout} />

      <div style={styles.content}>
        <div style={styles.header}>
          <h1 style={styles.title}>TOR Traffic Analysis Results</h1>
          <p style={styles.subtitle}>Source: {data?.sourceId} | Generated: {new Date(data?.timestamp).toLocaleString()}</p>
        </div>

        {/* Sample Log Section */}
        <div style={styles.logSection}>
          <div style={styles.logTitle}>
            <span>📋</span>
            <span>Processing Log</span>
          </div>
          <div style={styles.logContent}>
            {data?.log}
          </div>
        </div>

        {/* Main Container with TOR Path and Risk Assessment */}
        <div style={styles.mainContainer}>
          <h2 style={styles.containerTitle}>Analysis Overview</h2>

          <div style={styles.gridContainer}>
            {/* Predicted TOR Path */}
            <div style={styles.subContainer}>
              <div style={styles.subTitle}>
                <span>🔗</span>
                <span>Predicted TOR Path</span>
              </div>

              <div style={styles.pathInfo}>
                <div style={styles.infoLabel}>Entry ASN</div>
                <div style={styles.infoValue}>{data?.torPath?.entryASN}</div>
              </div>

              <div style={styles.pathInfo}>
                <div style={styles.infoLabel}>Exit ASN</div>
                <div style={styles.infoValue}>{data?.torPath?.exitASN}</div>
              </div>

              <div style={styles.chartContainer}>
                <div style={styles.infoLabel}>Confidence Analysis Along Path</div>
                <div style={styles.barChart}>
                  {data?.torPath?.confidenceScores?.map((item, index) => (
                    <div key={index} style={styles.barItem}>
                      <div style={styles.barLabel}>{item.node}</div>
                      <div style={styles.barWrapper}>
                        <div 
                          style={{
                            ...styles.barFill,
                            width: `${item.confidence}%`
                          }}
                        >
                          <span style={styles.barValue}>{item.confidence}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Risk Assessment */}
            <div style={styles.subContainer}>
              <div style={styles.subTitle}>
                <span>⚠️</span>
                <span>Risk Assessment</span>
              </div>

              <div style={{
                ...styles.riskBox,
                background: '#f0f9ff',
                border: '2px solid #bae6fd'
              }}>
                <div style={{...styles.riskLabelText, color: '#0369a1'}}>Confidence Score</div>
                <div style={{...styles.riskValueText, color: '#0c4a6e'}}>
                  {data?.riskAssessment?.confidenceScore}%
                </div>
              </div>

              <div style={{
                ...styles.riskBox,
                background: riskColors.background,
                border: `2px solid ${riskColors.color}40`
              }}>
                <div style={{...styles.riskLabelText, color: riskColors.color}}>Risk Level</div>
                <div style={{...styles.riskValueText, color: riskColors.color}}>
                  {data?.riskAssessment?.riskLevel}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* TOR Network Nodes */}
        <div style={styles.nodesSection}>
          <h2 style={styles.containerTitle}>
            <span style={{marginRight: '10px'}}>🌐</span>
            TOR Network Nodes
          </h2>
          
          <div style={styles.nodesGrid}>
            {data?.torNodes?.map((node, index) => (
              <div
                key={index}
                style={styles.nodeCard}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={styles.nodeHeader}>
                  <span>🔒</span>
                  <span>{node.nodeId}</span>
                </div>
                <div style={styles.nodeInfo}>
                  <span style={styles.nodeLabel}>Location:</span>
                  <span style={styles.nodeValue}>{node.location}</span>
                </div>
                <div style={styles.nodeInfo}>
                  <span style={styles.nodeLabel}>IP Address:</span>
                  <span style={styles.nodeValue}>{node.ip}</span>
                </div>
                <div style={styles.nodeInfo}>
                  <span style={styles.nodeLabel}>Timestamp:</span>
                  <span style={styles.nodeValue}>{node.timestamp}</span>
                </div>
                <div style={styles.nodeInfo}>
                  <span style={styles.nodeLabel}>Status:</span>
                  <span style={{
                    ...styles.nodeValue,
                    color: node.status === 'Active' ? '#059669' : '#dc2626'
                  }}>
                    {node.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div style={styles.buttonGroup}>
          <button
            style={{...styles.button, ...styles.newAnalysisButton}}
            onClick={() => navigate('/home')}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(126,34,206,0.6)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(126,34,206,0.4)';
            }}
          >
            New Analysis
          </button>
          <button
            style={{...styles.button, ...styles.exportButton}}
            onClick={handleExport}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(5,150,105,0.6)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(5,150,105,0.4)';
            }}
          >
            Export Data
          </button>
        </div>
      </div>
    </div>
  );
}
