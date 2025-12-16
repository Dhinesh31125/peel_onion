import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import HomePage from './components/HomePage';
import VisualizationPage from './components/VisualizationPage';
import HistoryPage from './components/HistoryPage';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userId, setUserId] = useState('');
  const [historyData, setHistoryData] = useState([]);
  const [currentVisualization, setCurrentVisualization] = useState(null);

  const handleLogin = (userIdValue) => {
    setIsAuthenticated(true);
    setUserId(userIdValue);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserId('');
  };

  const addToHistory = (data) => {
    const historyEntry = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      ...data
    };
    setHistoryData([historyEntry, ...historyData]);
  };

  const clearHistory = () => {
    setHistoryData([]);
  };

  return (
    <Router>
      <Routes>
        <Route 
          path="/" 
          element={
            isAuthenticated ? 
            <Navigate to="/home" /> : 
            <LandingPage onLogin={handleLogin} />
          } 
        />
        <Route 
          path="/home" 
          element={
            isAuthenticated ? 
            <HomePage 
              userId={userId} 
              onLogout={handleLogout}
              onAnalyze={(data) => {
                setCurrentVisualization(data);
                addToHistory(data);
              }}
            /> : 
            <Navigate to="/" />
          } 
        />
        <Route 
          path="/visualization" 
          element={
            isAuthenticated ? 
            <VisualizationPage 
              userId={userId}
              onLogout={handleLogout}
              data={currentVisualization}
            /> : 
            <Navigate to="/" />
          } 
        />
        <Route 
          path="/history" 
          element={
            isAuthenticated ? 
            <HistoryPage 
              userId={userId}
              onLogout={handleLogout}
              historyData={historyData}
              onClearHistory={clearHistory}
              onViewDetails={(data) => setCurrentVisualization(data)}
            /> : 
            <Navigate to="/" />
          } 
        />
      </Routes>
    </Router>
  );
}
