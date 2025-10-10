import { useState } from 'react';
import SplashScreen from './pages/Splashscreen';
import HomePage from './pages/HomePage';
import MakananPage from './pages/MakananPage';
import MinumanPage from './pages/MinumanPage';
import ProfilePage from './pages/ProfilePage';
import DesktopNavbar from './components/navbar/DesktopNavbar';
import MobileNavbar from './components/navbar/MobileNavbar';
import PWABadge from './PWABadge';

// Ganti nama dari AppRoot menjadi App
export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentPage, setCurrentPage] = useState('home');

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  const handleNavigation = (page) => {
    setCurrentPage(page);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'makanan':
        return <MakananPage />;
      case 'minuman':
        return <MinumanPage />;
      case 'profile':
        return <ProfilePage />;
      default:
        return <HomePage />;
    }
  };

  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DesktopNavbar
        currentPage={currentPage}
        onNavigate={handleNavigation}
      />
      <main className="min-h-screen">
        {renderCurrentPage()}
      </main>
      <MobileNavbar
        currentPage={currentPage}
        onNavigate={handleNavigation}
      />
      <PWABadge />
    </div>
  );
}