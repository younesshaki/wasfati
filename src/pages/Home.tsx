import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useRecipes } from '../hooks/useRecipes';
import { Recipe } from '../types';

const Home: React.FC = () => {
  const recipes = useRecipes();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    if (query.length < 3) {
      return recipes;
    }
    const lowered = query.toLowerCase();
    return recipes.filter((r) => {
      return (
        r.titre.toLowerCase().includes(lowered) ||
        r.description.toLowerCase().includes(lowered) ||
        r.ingredients.some((ing) => ing.nom.toLowerCase().includes(lowered))
      );
    });
  }, [recipes, query]);

  return (
    <div className="home-container">
      <header>
        <h1>Wasfati</h1>
      </header>
      <section className="search-section">
        <input
          type="text"
          placeholder="Rechercher une recette..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <p>{filtered.length} recette(s) trouvée(s)</p>
      </section>
      <section className="list-section">
        {filtered.length === 0 && query.length >= 3 ? (
          <p>Aucune recette ne contient '{query}'. Vous pouvez chercher 'tarte', 'poulet', etc.</p>
        ) : (
          <div className="cards-grid">
            {filtered.map((r: Recipe) => (
              <Link key={r.id} to={`/recette/${encodeURIComponent(r.titre)}`} className="card">
                <img src={r.imgLink} alt={r.titre} />
                <h3>{r.titre}</h3>
                <p>{r.tempsMinute} min</p>
                <p>{r.description}</p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
