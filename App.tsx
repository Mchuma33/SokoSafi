import React, { useState } from 'react';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { Home } from './pages/Home';
import { Markets } from './pages/Markets';
import { Calculator } from './pages/Calculator';
import { Profile } from './pages/Profile';
import { Landing } from './pages/Landing';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentTab, setCurrentTab] = useState('home');
  const [selectedMarketId, setSelectedMarketId] = useState<string | null>(null);

  // Login Handler
  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentTab('home');
  };

  // Logout Handler
  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentTab('home');
    setSelectedMarketId(null);
  };

  // Handle Tab Switching
  const handleTabChange = (tab: string) => {
    setCurrentTab(tab);
    // If manually switching to markets tab, reset selection so it shows the list
    if (tab === 'markets') {
      setSelectedMarketId(null);
    }
  };

  // Handle selection from Home Dashboard
  const handleMarketSelectFromHome = (id: string) => {
    setSelectedMarketId(id);
    setCurrentTab('markets');
  };

  // If not logged in, show Landing Page
  if (!isLoggedIn) {
    return <Landing onLogin={handleLogin} />;
  }

  // Simple Router Switch for Logged In State
  const renderPage = () => {
    switch(currentTab) {
      case 'home':
        return <Home onMarketSelect={handleMarketSelectFromHome} />;
      case 'markets':
        return <Markets initialMarketId={selectedMarketId} />;
      case 'calculator':
        return <Calculator />;
      case 'profile':
        return <Profile onLogout={handleLogout} />;
      default:
        return <Home onMarketSelect={handleMarketSelectFromHome} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-50 font-sans">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {renderPage()}
      </main>

      <BottomNav currentTab={currentTab} setCurrentTab={handleTabChange} />
    </div>
  );
};

export default App;
