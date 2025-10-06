import { allRecipes } from '../data/allRecipes';
import { Clock, Star, ChefHat, Heart } from 'lucide-react';

//                 V V V V V V V V V V V V --- 1. PASTIKAN PROPS INI DITAMBAHKAN --- V V V V V V V V V V V V
export default function DetailPage({ recipeId, favoriteIds, onToggleFavorite }) {
  const recipe = allRecipes.find(r => r.id === recipeId);

  if (!recipe) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold text-slate-700">Resep tidak ditemukan!</h1>
      </div>
    );
  }

  // ==> 2. TAMBAHKAN BARIS INI UNTUK MENDEKLARASIKAN isFavorite <==
  const isFavorite = favoriteIds.includes(recipe.id);

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <img 
          src={recipe.image_url} 
          alt={recipe.name} 
          className="w-full h-64 md:h-96 object-cover" 
        />
        <div className="p-6 md:p-10">
          <div className="flex justify-between items-start">
            <span className={`text-sm font-semibold ${recipe.category === 'makanan' ? 'text-blue-700 bg-blue-100' : 'text-green-700 bg-green-100'} px-3 py-1.5 rounded-full`}>
              {recipe.category.charAt(0).toUpperCase() + recipe.category.slice(1)}
            </span>
            <button 
              onClick={() => onToggleFavorite(recipe.id)}
              className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition"
              aria-label="Toggle Favorite"
            >
              <Heart 
                className={`w-6 h-6 ${isFavorite ? 'text-red-500 fill-current' : 'text-gray-400'}`} 
              />
            </button>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-slate-800 my-4">{recipe.name}</h1>
          
          <div className="flex flex-wrap gap-4 text-slate-600 mb-8 border-y py-4">
            <div className="flex items-center space-x-2">
              <Star className="w-5 h-5 text-yellow-500" />
              <span>4.8 Rating</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>{recipe.ingredients.length} bahan</span>
            </div>
            <div className="flex items-center space-x-2">
              <ChefHat className="w-5 h-5" />
              <span>{recipe.steps.length} langkah</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
              <h2 className="text-2xl font-semibold text-slate-700 mb-4">Bahan-bahan:</h2>
              <ul className="list-disc list-inside space-y-2 text-slate-600">
                {recipe.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
              </ul>
            </div>
            <div className="md:col-span-2">
              <h2 className="text-2xl font-semibold text-slate-700 mb-4">Langkah-langkah:</h2>
              <ol className="list-decimal list-inside space-y-3 text-slate-600">
                {recipe.steps.map((step, i) => <li key={i}>{step}</li>)}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}