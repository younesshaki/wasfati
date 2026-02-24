import { useEffect, useState } from 'react';
import { Recipe } from '../types';

export const useRecipes = (): Recipe[] => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);

  useEffect(() => {
    // data is static import
    import('../data/data.json').then((module) => {
      setRecipes(module.default.content);
    });
  }, []);

  return recipes;
};
