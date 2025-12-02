import React, { useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { DashboardPlaceholder } from './components/DashboardPlaceholder';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  return (
    <div className="antialiased font-sans">
      {isAuthenticated ? (
        <DashboardPlaceholder onLogout={handleLogout} />
      ) : (
        <LoginPage onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;