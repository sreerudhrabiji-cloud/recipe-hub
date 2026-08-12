import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Clock, Flame, CheckCircle2, ArrowRight } from 'lucide-react';
import { toggleFavorite, getFavorites } from '../services/api';

const RecipeCard = ({ recipe, matchPercentage, missingIngredients, onFavoriteToggle }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const updateFavState = () => {
      const favs = getFavorites().map(String);
      setIsFavorite(favs.includes(String(recipe._id)));
    };
    updateFavState();
    window.addEventListener('storage', updateFavState);
    window.addEventListener('favoritesUpdated', updateFavState);
    return () => {
      window.removeEventListener('storage', updateFavState);
      window.removeEventListener('favoritesUpdated', updateFavState);
    };
  }, [recipe._id]);

  const handleFavoriteClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    const updatedFavs = await toggleFavorite(recipe._id);
    const idStr = String(recipe._id);
    const newFavState = updatedFavs.map(String).includes(idStr);
    setIsFavorite(newFavState);
    if (onFavoriteToggle) {
      onFavoriteToggle(recipe._id);
    }
  };

  const getCategoryClass = (category) => {
    if (category === 'Vegetarian') return 'badge-veg';
    if (category === 'Vegan') return 'badge-vegan';
    return 'badge-nonveg';
  };

  return (
    <div className="recipe-card">
      <div className="card-img-wrapper">
        <img
          src={recipe.image || 'https://healux.in/recipe/chicken-biriyani/'}
          alt={recipe.name}
          className="card-img"
          onError={(e) => {
            e.target.src = 'https://healux.in/recipe/chicken-biriyani/';
          }}
        />
        
        {/* Heart Favorite Toggle */}
        <button
          onClick={handleFavoriteClick}
          className={`card-favorite-btn ${isFavorite ? 'active' : ''}`}
          title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart size={20} fill={isFavorite ? '#ef4444' : 'none'} color={isFavorite ? '#ef4444' : '#64748b'} />
        </button>

        {/* Cuisine & Category Badges */}
        <div style={{ position: 'absolute', bottom: '12px', left: '12px', display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          <span className={`badge ${getCategoryClass(recipe.category)}`}>
            {recipe.category}
          </span>
          <span className="badge badge-cuisine">
            {recipe.cuisine}
          </span>
        </div>
      </div>

      <div className="card-body">
        <h3 className="card-title">{recipe.name}</h3>
        <p className="card-desc">{recipe.description}</p>

        {/* Ingredient Match Gauge if passed */}
        {typeof matchPercentage === 'number' && (
          <div className="match-gauge">
            <CheckCircle2 size={16} />
            <span>{matchPercentage}% Ingredient Match</span>
          </div>
        )}

        <div className="card-meta">
          <div className="card-meta-item">
            <Clock size={16} color="#f97316" />
            <span>{recipe.preparationTime} mins</span>
          </div>
          <div className="card-meta-item">
            <Flame size={16} color="#ef4444" />
            <span>{recipe.calories} kcal</span>
          </div>
          
          <Link
            to={`/recipe/${recipe._id}`}
            style={{
              marginLeft: 'auto',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.25rem',
              color: '#f97316',
              fontWeight: '700',
              fontSize: '0.85rem'
            }}
          >
            View Recipe <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
