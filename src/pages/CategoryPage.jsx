import { useState, useEffect } from 'react';
import { allRecipes } from '../data/allRecipes';
import RecipeGrid from '../components/RecipeGrid';
import Pagination from '../components/Pagination'; // <-- 1. Impor Pagination

export default function CategoryPage({ filter, onNavigate }) { 
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  
  // 2. Tambahkan state dan konstanta untuk pagination
  const [currentPage, setCurrentPage] = useState(1);
  const recipesPerPage = 9; // Tampilkan 9 resep per halaman

  useEffect(() => {
    if (filter === 'makanan' || filter === 'minuman') {
      setFilteredRecipes(allRecipes.filter(recipe => recipe.category === filter));
    } else {
      setFilteredRecipes(allRecipes);
    }
    setCurrentPage(1); // 3. Reset ke halaman 1 setiap kali filter berubah
  }, [filter]);

  // 4. Logika untuk memotong data resep sesuai halaman
  const indexOfLastRecipe = currentPage * recipesPerPage;
  const indexOfFirstRecipe = indexOfLastRecipe - recipesPerPage;
  const currentRecipes = filteredRecipes.slice(indexOfFirstRecipe, indexOfLastRecipe);

  return (
    <div className="p-4 md:p-8">
      <RecipeGrid 
        recipes={currentRecipes} // 5. Gunakan currentRecipes, bukan filteredRecipes
        onNavigate={onNavigate} 
        title={`Jelajahi Resep ${filter === 'makanan' ? 'Makanan' : 'Minuman'}`}
        description={`Temukan inspirasi ${filter === 'makanan' ? 'masakan' : 'minuman'} Nusantara favoritmu.`}
        category={filter === 'makanan' ? 'Makanan' : 'Minuman'}
        themeColor={filter === 'makanan' ? 'blue' : 'green'}
      />
      {/* 6. Tampilkan komponen Pagination jika total resep lebih banyak dari batas per halaman */}
      {filteredRecipes.length > recipesPerPage && (
        <Pagination 
          recipesPerPage={recipesPerPage} 
          totalRecipes={filteredRecipes.length} 
          paginate={setCurrentPage}
          currentPage={currentPage}
        />
      )}
    </div>
  );
}