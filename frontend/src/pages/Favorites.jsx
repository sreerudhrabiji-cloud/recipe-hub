import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Utensils, ArrowRight } from 'lucide-react';
import RecipeCard from '../components/RecipeCard';
import { getFavorites, fetchRecipes } from '../services/api';

const Favorites = () => {
  const [favoriteRecipes, setFavoriteRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFavorites = async () => {
      setLoading(true);
      const favIds = getFavorites().map(String);
      const allRecipes = await fetchRecipes();
      const filtered = allRecipes.filter(r => favIds.includes(String(r._id)));
      setFavoriteRecipes(filtered);
      setLoading(false);
    };

    loadFavorites();
    window.addEventListener('storage', loadFavorites);
    window.addEventListener('favoritesUpdated', loadFavorites);
    return () => {
      window.removeEventListener('storage', loadFavorites);
      window.removeEventListener('favoritesUpdated', loadFavorites);
    };
  }, []);

  const handleToggleFavorite = (recipeId) => {
    setFavoriteRecipes(prev => prev.filter(r => String(r._id) !== String(recipeId)));
  };

  return (
    <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '4rem' }}>
      <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 2.5rem auto' }}>
        <div style={{
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          background: '#fee2e2',
          color: '#ef4444',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1rem auto'
        }}>
          <Heart size={28} fill="#ef4444" />
        </div>
        <h1 style={{ fontSize: '2.4rem', color: '#0f172a', marginBottom: '0.5rem' }}>
          Your Favorite Recipes
        </h1>
        <p style={{ color: '#64748b' }}>
          Quickly access all the recipes you've saved for later cooking. Click the heart to remove any dish.
        </p>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: '#64748b' }}>
          Loading saved favorites...
        </div>
      ) : favoriteRecipes.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '4rem 2rem',
          background: '#ffffff',
          borderRadius: '24px',
          border: '1px dashed #cbd5e1',
          maxWidth: '500px',
          margin: '0 auto'
        }}>
          <Utensils size={40} color="#94a3b8" style={{ marginBottom: '1rem' }} />
          <h3 style={{ fontSize: '1.25rem', color: '#0f172a', marginBottom: '0.5rem' }}>No Favorite Recipes Yet</h3>
          <p style={{ color: '#64748b', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
            Click the heart icon on any recipe card to save it to your personal cookbook!
          </p>
          <Link to="/explore" className="btn btn-primary">
            Discover Recipes <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <div className="recipe-grid">
          {favoriteRecipes.map((recipe) => (
            <RecipeCard key={recipe._id} recipe={recipe} onFavoriteToggle={handleToggleFavorite} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
