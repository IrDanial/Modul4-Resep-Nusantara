import { useState, useEffect } from 'react'; // <-- 1. Impor useEffect
import SplashScreen from './pages/SplashScreen';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import DetailPage from './pages/DetailPage';
import ProfilePage from './pages/ProfilePage';
import DesktopNavbar from './components/navbar/DesktopNavbar';
import MobileNavbar from './components/navbar/MobileNavbar';
import PWABadge from './PWABadge';
import FavoritesPage from './pages/FavoritesPage';
// (Kita akan impor FavoritesPage di langkah berikutnya)

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentPage, setCurrentPage] = useState({ page: 'home' });
  
  // 2. Tambahkan state untuk favorites, dimuat dari localStorage
  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem('favorites');
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  // 3. Tambahkan useEffect untuk menyimpan favorites ke localStorage
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const handleSplashComplete = () => { setShowSplash(false); };
  const handleNavigation = (navState) => { setCurrentPage(navState); };

  // 4. Tambahkan fungsi untuk menambah/menghapus favorit
  const handleToggleFavorite = (recipeId) => {
    setFavorites(prev => 
      prev.includes(recipeId)
        ? prev.filter(id => id !== recipeId) // Hapus
        : [...prev, recipeId] // Tambah
    );
  };

  const renderCurrentPage = () => {
    switch (currentPage.page) {
      case 'home':
        return <HomePage onNavigate={handleNavigation} />;
      case 'category':
        return <CategoryPage filter={currentPage.filter} onNavigate={handleNavigation} />;
      case 'detail':
        // Teruskan props baru ke DetailPage
        return <DetailPage 
          recipeId={currentPage.recipeId}
          favoriteIds={favorites}
          onToggleFavorite={handleToggleFavorite}
        />;
      // case 'favorites' akan ditambahkan nanti
      case 'profile':
        return <ProfilePage />;

      case 'favorites': // <-- Tambahkan ini
        return <FavoritesPage favoriteIds={favorites} onNavigate={handleNavigation} />;
      default:
        return <HomePage onNavigate={handleNavigation} />;
    }
  };

  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DesktopNavbar currentPage={currentPage.page} onNavigate={handleNavigation} />
      <main className="min-h-screen">{renderCurrentPage()}</main>
      <MobileNavbar currentPage={currentPage.page} onNavigate={handleNavigation} />
      <PWABadge />
    </div>
  );
}