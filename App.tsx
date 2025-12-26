import React, { useState } from 'react';
import { UserRole, View, ScanResult } from './types';
import { Auth } from './pages/Auth';
import { Home } from './pages/Home';
import { UserPortal } from './pages/UserPortal';
import { AdminPortal } from './pages/AdminPortal';
import { PortalLayout } from './components/Layout';

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole>(UserRole.GUEST);
  const [currentView, setCurrentView] = useState<View>(View.LANDING);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);

  const handleLogin = (selectedRole: UserRole) => {
    setRole(selectedRole);
    if (selectedRole === UserRole.ADMIN) {
      setCurrentView(View.ADMIN_DASHBOARD);
    } else {
      setCurrentView(View.USER_DASHBOARD);
    }
  };

  const handleLogout = () => {
    setRole(UserRole.GUEST);
    setCurrentView(View.LANDING);
    setScanResult(null);
  };

  if (role === UserRole.GUEST) {
    if (currentView === View.LANDING) {
      return <Home onNavigate={setCurrentView} />;
    }
    return <Auth onLogin={handleLogin} onBack={() => setCurrentView(View.LANDING)} />;
  }

  return (
    <PortalLayout 
      currentView={currentView} 
      role={role} 
      onNavigate={setCurrentView}
      onLogout={handleLogout}
    >
      {role === UserRole.USER ? (
        <UserPortal 
          currentView={currentView} 
          onNavigate={setCurrentView} 
          scanResult={scanResult}
          setScanResult={setScanResult}
        />
      ) : (
        <AdminPortal currentView={currentView} />
      )}
    </PortalLayout>
  );
};

export default App;