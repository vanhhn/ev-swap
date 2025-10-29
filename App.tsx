import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { ThemeProvider, I18nProvider } from './contexts';

import MainLayout from './components/MainLayout';
import LoginScreen from './screens/LoginScreen';
import SignUpScreen from './screens/SignUpScreen';
import HomeScreen from './screens/HomeScreen';
import MapScreen from './screens/MapScreen';
import StationDetailsScreen from './screens/StationDetailsScreen';
import WalletScreen from './screens/WalletScreen';
import HistoryScreen from './screens/HistoryScreen';
import AccountScreen from './screens/AccountScreen';
import HelpScreen from './screens/HelpScreen';
import PersonalInfoScreen from './screens/PersonalInfoScreen';
import SettingsScreen from './screens/SettingsScreen';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => setIsLoggedIn(true);
  const handleLogout = () => setIsLoggedIn(false);

  const ProtectedRoutes = () => {
    return <Outlet context={{ onLogout: handleLogout }} />;
  };

  return (
    <ThemeProvider>
      <I18nProvider>
        <Router>
          <Routes>
            {isLoggedIn ? (
                <Route element={<ProtectedRoutes/>}>
                    {/* Routes with bottom nav */}
                    <Route element={<MainLayout />}>
                        <Route path="/" element={<HomeScreen />} />
                        <Route path="map" element={<MapScreen />} />
                        <Route path="wallet" element={<WalletScreen />} />
                        <Route path="history" element={<HistoryScreen />} />
                        <Route path="account" element={<AccountScreen />} />
                    </Route>
                    {/* Routes without bottom nav */}
                    <Route path="station/:id" element={<StationDetailsScreen />} />
                    <Route path="support" element={<HelpScreen />} />
                    <Route path="account/personal-info" element={<PersonalInfoScreen />} />
                    <Route path="account/settings" element={<SettingsScreen />} />
                    
                    <Route path="*" element={<Navigate to="/" />} />
                </Route>
            ) : (
                <>
                    <Route path="/login" element={<LoginScreen onLogin={handleLogin} />} />
                    <Route path="/signup" element={<SignUpScreen />} />
                    <Route path="*" element={<Navigate to="/login" />} />
                </>
            )}
          </Routes>
        </Router>
      </I18nProvider>
    </ThemeProvider>
  );
};

export default App;