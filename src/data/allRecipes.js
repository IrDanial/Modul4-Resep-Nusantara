// src/data/allRecipes.js
import { ResepMakanan } from './makanan';
import { ResepMinuman } from './minuman';

const makananArray = Object.values(ResepMakanan.resep).map(resep => ({
  ...resep,
  category: 'makanan'
}));

const minumanArray = Object.values(ResepMinuman.resep).map(resep => ({
  ...resep,
  category: 'minuman'
}));

export const allRecipes = [...makananArray, ...minumanArray];