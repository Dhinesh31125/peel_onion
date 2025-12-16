import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';

export default function HistoryPage({ userId, onLogout, historyData, onClearHistory, onViewDetails }) {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);

  const handleView = (item) => {
    setSelectedItem(item);
  };

  const handleBack = () => {
    setSelectedItem(null);
  };

  const handleDownload = (item) => {
    const exportData = JSON.stringify(item, null, 2);
    const blob = new Blob([exportData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tor-analysis-${item.sourceId}-${item.id}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const filteredHistory = historyData.filter(item => {
    const searchLower = searchTerm.toLowerCase();
    const dateStr = new Date(item.timestamp).toLocaleDateString();
    return (
      item.sourceId.toLowerCase().includes(searchLower) ||
      dateStr.includes(searchLower)
    );
  });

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
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '30px',
      flexWrap: 'wrap',
      gap: '20px'
    },
    headerLeft: {
      flex: 1
    },
    title: {
      fontSize: '32px',
      fontWeight: 'bold',
      color: '#1e3c72',
      marginBottom: '8px'
    },
    subtitle: {
      fontSize: '16px',
      color: '#6b7280'
    },
    clearAllButton: {
      padding: '12px 30px',
      background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
      color: '#fff',
      border: 'none',
      borderRadius: '10px',
      fontSize: '16px',
      fontWeight: 'bold',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 15px rgba(220,38,38,0.4)',
      textTransform: 'uppercase',
      letterSpacing: '1px'
    },
    searchContainer: {
      marginBottom: '30px'
    },
    searchInput: {
      width: '100%',
      padding: '16px 20px',
      borderRadius: '12px',
      border: '2px solid #e5e7eb',
      fontSize: '16px',
      boxSizing: 'border-box',
      transition: 'all 0.3s ease',
      outline: 'none',
      background: '#fff'
    },
    historyList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    },
    historyCard: {
      background: '#fff',
      borderRadius: '15px',
      padding: '25px 30px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
      border: '2px solid #e5e7eb',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: '20px',
      transition: 'all 0.3s ease'
    },
    historyCardHover: {
      transform: 'translateX(5px)',
      boxShadow: '0 6px 25px rgba(0,0,0,0.12)',
      borderColor: '#7e22ce'
    },
    historyInfo: {
      flex: 1
    },
    historyTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      color: '#1e3c72',
      marginBottom: '10px'
    },
    historyMeta: {
      display: 'flex',
      gap: '20px',
      flexWrap: 'wrap'
    },
    metaItem: {
      fontSize: '14px',
      color: '#6b7280',
      display: 'flex',
      alignItems: 'center',
      gap: '5px'
    },
    metaLabel: {
      fontWeight: '600'
    },
    viewButton: {
      padding: '12px 30px',
      background: 'linear-gradient(135deg, #7e22ce 0%, #5b21b6 100%)',
      color: '#fff',
      border: 'none',
      borderRadius: '10px',
      fontSize: '14px',
      fontWeight: 'bold',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 10px rgba(126,34,206,0.3)',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    },
    emptyState: {
      textAlign: 'center',
      padding: '60px 20px',
      background: '#fff',
      borderRadius: '15px',
      border: '2px dashed #e5e7eb'
    },
    emptyIcon: {
      fontSize: '64px',
      marginBottom: '20px'
    },
    emptyText: {
      fontSize: '18px',
      color: '#6b7280',
      marginBottom: '10px'
    },
    // Visualization Detail Styles
    detailContainer: {
      background: '#fff',
      borderRadius: '20px',
      padding: '40px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
      border: '2px solid #e5e7eb'
    },
    backButton: {
      padding: '12px 30px',
      background: '#fff',
      color: '#7e22ce',
      border: '2px solid #7e22ce',
      borderRadius: '10px',
      fontSize: '16px',
      fontWeight: 'bold',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      marginBottom: '30px',
      textTransform: 'uppercase',
      letterSpacing: '1px'
    },
    downloadButton: {
      padding: '12px 30px',
      background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
      color: '#fff',
      border: 'none',
      borderRadius: '10px',
      fontSize: '16px',
      fontWeight: 'bold',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 15px rgba(5,150,105,0.4)',
      marginLeft: '15px',
      textTransform: 'uppercase',
      letterSpacing: '1px'
    },
    detailTitle: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#1e3c72',
      marginBottom: '30px',
      paddingBottom: '15px',
      borderBottom: '3px solid #7e22ce'
    },
    logSection: {
      background: '#1e293b',
      borderRadius: '15px',
      padding: '25px',
      marginBottom: '30px',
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
    gridContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: '25px',
      marginBottom: '30px'
    },
    subContainer: {
      background: 'linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)',
      borderRadius: '15px',
      padding: '25px',
      border: '2px solid #e9d5ff',
      boxShadow: '0 4px 15px rgba(126,34,206,0.1)'
    },
    subTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      color: '#5b21b6',
      marginBottom: '15px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    infoItem: {
      marginBottom: '15px'
    },
    infoLabel: {
      fontSize: '13px',
      fontWeight: '600',
      color: '#6b7280',
      marginBottom: '5px'
    },
    infoValue: {
      fontSize: '15px',
      color: '#1e3c72',
      fontWeight: 'bold',
      padding: '8px',
      background: '#fff',
      borderRadius: '6px',
      border: '1px solid #e5e7eb'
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

  if (selectedItem) {
    const riskColors = getRiskColor(selectedItem.riskAssessment?.riskLevel);
    
    return (
      <div style={styles.container}>
        <Navbar userId={userId} onLogout={onLogout} />
        
        <div style={styles.content}>
          <div>
            <button
              style={styles.backButton}
              onClick={handleBack}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#7e22ce';
                e.currentTarget.style.color = '#fff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#fff';
                e.currentTarget.style.color = '#7e22ce';
              }}
            >
              ← Back to History
            </button>
            <button
              style={styles.downloadButton}
              onClick={() => handleDownload(selectedItem)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(5,150,105,0.6)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(5,150,105,0.4)';
              }}
            >
              Download Report
            </button>
          </div>

          <div style={styles.detailContainer}>
            <h2 style={styles.detailTitle}>Analysis Details - {selectedItem.sourceId}</h2>

            {/* Log Section */}
            <div style={styles.logSection}>
              <div style={styles.logTitle}>
                <span>📋</span>
                <span>Processing Log</span>
              </div>
              <div style={styles.logContent}>
                {selectedItem.log}
              </div>
            </div>

            {/* TOR Path and Risk Assessment */}
            <div style={styles.gridContainer}>
              <div style={styles.subContainer}>
                <div style={styles.subTitle}>
                  <span>🔗</span>
                  <span>TOR Path Information</span>
                </div>
                <div style={styles.infoItem}>
                  <div style={styles.infoLabel}>Entry ASN</div>
                  <div style={styles.infoValue}>{selectedItem.torPath?.entryASN}</div>
                </div>
                <div style={styles.infoItem}>
                  <div style={styles.infoLabel}>Exit ASN</div>
                  <div style={styles.infoValue}>{selectedItem.torPath?.exitASN}</div>
                </div>
              </div>

              <div style={styles.subContainer}>
                <div style={styles.subTitle}>
                  <span>⚠️</span>
                  <span>Risk Assessment</span>
                </div>
                <div style={styles.infoItem}>
                  <div style={styles.infoLabel}>Confidence Score</div>
                  <div style={{...styles.infoValue, color: '#0c4a6e', background: '#f0f9ff'}}>
                    {selectedItem.riskAssessment?.confidenceScore}%
                  </div>
                </div>
                <div style={styles.infoItem}>
                  <div style={styles.infoLabel}>Risk Level</div>
                  <div style={{
                    ...styles.infoValue,
                    background: riskColors.background,
                    color: riskColors.color,
                    border: `2px solid ${riskColors.color}`
                  }}>
                    {selectedItem.riskAssessment?.riskLevel}
                  </div>
                </div>
              </div>
            </div>

            {/* TOR Nodes */}
            <div style={styles.subContainer}>
              <div style={styles.subTitle}>
                <span>🌐</span>
                <span>TOR Network Nodes ({selectedItem.torNodes?.length})</span>
              </div>
              <div style={styles.gridContainer}>
                {selectedItem.torNodes?.map((node, index) => (
                  <div key={index} style={{
                    background: '#fff',
                    padding: '15px',
                    borderRadius: '10px',
                    border: '1px solid #e5e7eb'
                  }}>
                    <div style={{
                      fontSize: '15px',
                      fontWeight: 'bold',
                      color: '#1e3c72',
                      marginBottom: '10px'
                    }}>
                      {node.nodeId}
                    </div>
                    <div style={{fontSize: '13px', color: '#6b7280', marginBottom: '5px'}}>
                      <strong>Location:</strong> {node.location}
                    </div>
                    <div style={{fontSize: '13px', color: '#6b7280', marginBottom: '5px'}}>
                      <strong>IP:</strong> {node.ip}
                    </div>
                    <div style={{fontSize: '13px', color: '#6b7280'}}>
                      <strong>Status:</strong> <span style={{
                        color: node.status === 'Active' ? '#059669' : '#dc2626',
                        fontWeight: 'bold'
                      }}>{node.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <Navbar userId={userId} onLogout={onLogout} />

      <div style={styles.content}>
        <div style={styles.header}>
          <div style={styles.headerLeft}>
            <h1 style={styles.title}>Analysis History</h1>
            <p style={styles.subtitle}>Review past TOR traffic investigation</p>
          </div>
          {historyData.length > 0 && (
            <button
              style={styles.clearAllButton}
              onClick={() => {
                if (window.confirm('Are you sure you want to clear all history?')) {
                  onClearHistory();
                }
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(220,38,38,0.6)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(220,38,38,0.4)';
              }}
            >
              Clear All
            </button>
          )}
        </div>

        {historyData.length > 0 && (
          <div style={styles.searchContainer}>
            <input
              type="text"
              placeholder="Search by source ID or date..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={styles.searchInput}
            />
          </div>
        )}

        {filteredHistory.length === 0 ? (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>📊</div>
            <div style={styles.emptyText}>
              {historyData.length === 0 ? 'No analysis history available' : 'No results found'}
            </div>
            <p style={{color: '#9ca3af', fontSize: '14px'}}>
              {historyData.length === 0 
                ? 'Start analyzing TOR traffic to see your history here'
                : 'Try adjusting your search terms'
              }
            </p>
          </div>
        ) : (
          <div style={styles.historyList}>
            {filteredHistory.map((item) => (
              <div
                key={item.id}
                style={styles.historyCard}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateX(5px)';
                  e.currentTarget.style.boxShadow = '0 6px 25px rgba(0,0,0,0.12)';
                  e.currentTarget.style.borderColor = '#7e22ce';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateX(0)';
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
                  e.currentTarget.style.borderColor = '#e5e7eb';
                }}
              >
                <div style={styles.historyInfo}>
                  <div style={styles.historyTitle}>{item.sourceId}</div>
                  <div style={styles.historyMeta}>
                    <div style={styles.metaItem}>
                      <span style={styles.metaLabel}>Date:</span>
                      <span>{new Date(item.timestamp).toLocaleDateString()}</span>
                    </div>
                    <div style={styles.metaItem}>
                      <span style={styles.metaLabel}>Time:</span>
                      <span>{new Date(item.timestamp).toLocaleTimeString()}</span>
                    </div>
                    <div style={styles.metaItem}>
                      <span style={styles.metaLabel}>Type:</span>
                      <span>{item.type === 'text' ? 'Text Analysis' : 'File Analysis'}</span>
                    </div>
                    <div style={styles.metaItem}>
                      <span style={styles.metaLabel}>Risk:</span>
                      <span style={{
                        color: getRiskColor(item.riskAssessment?.riskLevel).color,
                        fontWeight: 'bold'
                      }}>
                        {item.riskAssessment?.riskLevel}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  style={styles.viewButton}
                  onClick={() => handleView(item)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 6px 15px rgba(126,34,206,0.5)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 10px rgba(126,34,206,0.3)';
                  }}
                >
                  View
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
