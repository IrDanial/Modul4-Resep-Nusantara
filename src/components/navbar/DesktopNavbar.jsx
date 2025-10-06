import logoUrl from '../../assets/LOGORN.png';
import { Home, ChefHat, Coffee, User, Heart } from 'lucide-react';


export default function DesktopNavbar({ currentPage, onNavigate }) {
  const navItems = [
    { id: 'home', label: 'Beranda' },
    { id: 'makanan', label: 'Makanan' },
    { id: 'minuman', label: 'Minuman' },
    { id: 'favorites', label: 'Favorit' }, // Akan kita tambahkan nanti
    { id: 'profile', label: 'Profile' }
  ];

  const handleNavClick = (itemId) => {
    if (itemId === 'makanan' || itemId === 'minuman') {
      onNavigate({ page: 'category', filter: itemId });
    } else {
      onNavigate({ page: itemId });
    }
  };

  return (
    <nav className="hidden md:block shadow-lg border-b border-blue-100 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-4 cursor-pointer" onClick={() => handleNavClick('home')}>
            <img src={logoUrl} alt="Logo" className="w-12 h-12 object-contain" />
            <div>
              <h1 className="text-2xl font-bold ...">Resep</h1>
              <h2 className="text-base font-semibold ...">Nusantara</h2>
            </div>
          </div>
          <div className="flex items-center space-x-10">
            {navItems.map((item) => (
              <button key={item.id} onClick={() => handleNavClick(item.id)}
                className={`px-4 py-3 text-base font-medium ... ${currentPage === item.id ? 'text-blue-600 border-blue-500' : 'text-slate-600 border-transparent hover:text-blue-500'}`}>
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}