import { Home, ChefHat, Coffee, User } from 'lucide-react';

export default function MobileNavbar({ currentPage, onNavigate }) {
  const navItems = [
    { id: 'home', label: 'Beranda', icon: Home },
    { id: 'makanan', label: 'Makanan', icon: ChefHat },
    { id: 'minuman', label: 'Minuman', icon: Coffee },
    // { id: 'favorites', label: 'Favorit', icon: Heart }, // Akan kita tambahkan nanti
    { id: 'profile', label: 'Profile', icon: User }
  ];

  const handleNavClick = (itemId) => {
    if (itemId === 'makanan' || itemId === 'minuman') {
      onNavigate({ page: 'category', filter: itemId });
    } else {
      onNavigate({ page: itemId });
    }
  };

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t z-50">
      <div className="flex justify-around max-w-sm mx-auto">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button key={item.id} onClick={() => handleNavClick(item.id)}
              className={`flex flex-col items-center py-2 px-3 ... ${isActive ? 'text-blue-600' : 'text-gray-400'}`}>
              <IconComponent size={20} className="mb-1" strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}