import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useRecipes } from '../hooks/useRecipes';
import { Recipe } from '../types';

const RecipeDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const recipes = useRecipes();

  const recipe: Recipe | undefined = React.useMemo(() => {
    if (!slug) return undefined;
    const title = decodeURIComponent(slug);
    return recipes.find((r) => r.titre === title);
  }, [recipes, slug]);

  if (!recipe) {
    return (
      <div>
        <h2>Recette introuvable</h2>
        <button onClick={() => navigate('/')}>Retour à l'accueil</button>
      </div>
    );
  }

  return (
    <div className="detail-container">
      <h1>{recipe.titre}</h1>
      <img src={recipe.imgLink} alt={recipe.titre} />
      <p>{recipe.tempsMinute} minutes</p>
      <p>{recipe.description}</p>
      <h3>Ingrédients</h3>
      <ul>
        {recipe.ingredients.map((ing, idx) => (
          <li key={idx}>{ing.nom} - {ing.quantite}</li>
        ))}
      </ul>
      <button onClick={() => navigate('/')}>Retour</button>
    </div>
  );
};

export default RecipeDetail;
