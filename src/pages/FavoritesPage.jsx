import { allRecipes } from '../data/allRecipes';
import RecipeGrid from '../components/RecipeGrid';

export default function FavoritesPage({ favoriteIds, onNavigate }) {
  const favoriteRecipes = allRecipes.filter(recipe => favoriteIds.includes(recipe.id));

  return (
    <div className="p-4 md:p-8">
      <RecipeGrid
        recipes={favoriteRecipes}
        onNavigate={onNavigate}
        title="Resep Favorit Anda"
        description="Koleksi resep pilihan yang Anda simpan untuk diakses kapan saja."
        category="Favorit"
        themeColor="blue" // Anda bisa memilih tema warna
      />
    </div>
  );
}