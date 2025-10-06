import { Clock, Star, ChefHat } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

export default function RecipeGrid({ recipes, onNavigate, title, description, category, themeColor }) {
  const [visibleCards, setVisibleCards] = useState(new Set());
  const cardRefs = useRef([]);

  useEffect(() => {
    cardRefs.current = cardRefs.current.slice(0, recipes.length);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = parseInt(entry.target.dataset.index);
          setTimeout(() => {
            setVisibleCards(prev => new Set(prev).add(index));
          }, (index % 3) * 150); 
        }
      });
    }, { threshold: 0.1 });

    cardRefs.current.forEach((ref, index) => {
      if (ref) {
        ref.dataset.index = index;
        observer.observe(ref);
      }
    });

    return () => {
      if (observer) {
        observer.disconnect();
      }
    };
  }, [recipes]);

  const themeClasses = {
    blue: { shadow: 'shadow-blue-500/5 hover:shadow-blue-500/15', gradient: 'to-blue-500/5', tagBg: 'bg-blue-100/90', tagText: 'text-blue-700', titleHover: 'group-hover:text-blue-600' },
    green: { shadow: 'shadow-green-500/5 hover:shadow-green-500/15', gradient: 'to-green-500/5', tagBg: 'bg-green-100/90', tagText: 'text-green-700', titleHover: 'group-hover:text-green-600' },
  };
  const currentTheme = themeClasses[themeColor] || themeClasses.blue;

  return (
    <section>
      <h1 className="text-3xl md:text-5xl font-bold text-slate-800 text-center mb-4">{title}</h1>
      <p className="text-center text-slate-500 max-w-2xl mx-auto mb-8">{description}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
        {recipes.map((recipe, index) => (
          <div 
            key={recipe.id} 
            ref={el => cardRefs.current[index] = el}
            onClick={() => onNavigate({ page: 'detail', recipeId: recipe.id })}
            // onClick untuk halaman detail akan kita tambahkan nanti
            className={`group transform transition-all duration-700 ${visibleCards.has(index) ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
          >
            <div className={`relative bg-white/15 backdrop-blur-xl border border-white/25 rounded-2xl md:rounded-3xl overflow-hidden shadow-lg md:shadow-2xl ${currentTheme.shadow} transition-all duration-500 cursor-pointer group-hover:scale-105 group-hover:bg-white/20`}>
              <div className={`absolute inset-0 bg-gradient-to-br from-white/5 via-transparent ${currentTheme.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="relative h-32 md:h-56 overflow-hidden">
                <img src={recipe.image_url} alt={recipe.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
              </div>
              <div className="relative z-10 p-4 md:p-8">
                <div className="flex items-center justify-between mb-3 md:mb-4">
                  <span className={`text-xs font-semibold ${currentTheme.tagText} ${currentTheme.tagBg} px-2 md:px-3 py-1 md:py-1.5 rounded-full`}>{category}</span>
                  <div className="flex items-center space-x-1 bg-white/90 px-2 py-1 rounded-full">
                    <Star className="w-3 h-3 md:w-4 md:h-4 text-yellow-500 fill-current" />
                    <span className="text-xs md:text-sm font-semibold text-slate-700">4.8</span>
                  </div>
                </div>
                <h3 className={`font-bold text-slate-800 mb-3 md:mb-4 text-base md:text-xl ${currentTheme.titleHover} transition-colors duration-200 line-clamp-2`}>{recipe.name}</h3>
                <div className="flex items-center justify-between text-xs md:text-sm text-slate-600">
                  <div className="flex items-center space-x-1 md:space-x-2 bg-white/70 px-2 md:px-3 py-1 md:py-2 rounded-full">
                    <Clock className="w-3 h-3 md:w-4 md:h-4" />
                    <span className="font-medium">{recipe.ingredients.length} bahan</span>
                  </div>
                  <div className="flex items-center space-x-1 md:space-x-2 bg-white/70 px-2 md:px-3 py-1 md:py-2 rounded-full">
                    <ChefHat className="w-3 h-3 md:w-4 md:h-4" />
                    <span className="font-medium">{recipe.steps.length} langkah</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {recipes.length === 0 && (<div className="text-center py-16"><p className="text-slate-500">{category} tidak ditemukan. Coba kata kunci lain.</p></div>)}
    </section>
  );
}