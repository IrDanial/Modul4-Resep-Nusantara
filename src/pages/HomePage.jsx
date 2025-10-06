import { useState } from 'react';
import { allRecipes } from '../data/allRecipes'; // 1. Impor semua resep

// 2. Impor komponen yang akan kita gunakan
import HeroSection from '../components/home/HeroSection';
import RecipeGrid from '../components/RecipeGrid';
import Pagination from '../components/Pagination';

export default function HomePage({ onNavigate }) {
  // 3. Pisahkan semua resep menjadi makanan dan minuman
  const allMakanan = allRecipes.filter(recipe => recipe.category === 'makanan');
  const allMinuman = allRecipes.filter(recipe => recipe.category === 'minuman');

  // 4. Buat state pagination terpisah untuk masing-masing kategori
  const [makananPage, setMakananPage] = useState(1);
  const [minumanPage, setMinumanPage] = useState(1);
  const recipesPerPage = 6; // Kita tampilkan 6 resep per halaman di Homepage

  // --- Logika Pagination untuk Makanan ---
  const indexOfLastMakanan = makananPage * recipesPerPage;
  const indexOfFirstMakanan = indexOfLastMakanan - recipesPerPage;
  const currentMakanan = allMakanan.slice(indexOfFirstMakanan, indexOfLastMakanan);

  // --- Logika Pagination untuk Minuman ---
  const indexOfLastMinuman = minumanPage * recipesPerPage;
  const indexOfFirstMinuman = indexOfLastMinuman - recipesPerPage;
  const currentMinuman = allMinuman.slice(indexOfFirstMinuman, indexOfLastMinuman);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 pb-20 md:pb-8">
      <HeroSection />

      <main className="max-w-7xl mx-auto px-4 md:px-8 space-y-12 md:space-y-16">
        
        {/* === SEKSI MAKANAN === */}
        <div>
          <RecipeGrid 
            recipes={currentMakanan} 
            onNavigate={onNavigate} 
            title="Katalog Resep Makanan"
            description="Temukan inspirasi masakan Nusantara favoritmu dari seluruh katalog kami."
            category="Makanan"
            themeColor="blue"
          />
          {allMakanan.length > recipesPerPage && (
            <Pagination 
              recipesPerPage={recipesPerPage} 
              totalRecipes={allMakanan.length} 
              paginate={setMakananPage}
              currentPage={makananPage}
            />
          )}
        </div>

        {/* === SEKSI MINUMAN === */}
        <div>
          <RecipeGrid 
            recipes={currentMinuman} 
            onNavigate={onNavigate} 
            title="Katalog Resep Minuman"
            description="Jelajahi semua minuman segar, hangat, dan kekinian yang kami miliki."
            category="Minuman"
            themeColor="green"
          />
          {allMinuman.length > recipesPerPage && (
            <Pagination 
              recipesPerPage={recipesPerPage} 
              totalRecipes={allMinuman.length} 
              paginate={setMinumanPage}
              currentPage={minumanPage}
            />
          )}
        </div>

      </main>
    </div>
  );
}