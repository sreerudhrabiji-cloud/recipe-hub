import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Clock, Flame, Heart, ExternalLink, AlertTriangle, CheckCircle2, ShoppingBag, ArrowLeft, Utensils, Edit, Trash2 } from 'lucide-react';
import { fetchRecipeById, fetchSimilarRecipes, toggleFavorite, getFavorites, getGroceryLinks, deleteRecipe } from '../services/api';
import RecipeCard from '../components/RecipeCard';

const RecipeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [similarRecipes, setSimilarRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const loadRecipeDetails = async () => {
      setLoading(true);
      const data = await fetchRecipeById(id);
      setRecipe(data);

      if (data) {
        const favs = getFavorites();
        setIsFavorite(favs.includes(data._id));
        const similar = await fetchSimilarRecipes(data._id, data.cuisine, data.category);
        setSimilarRecipes(similar);
      }

      setLoading(false);
    };

    loadRecipeDetails();
    window.scrollTo(0, 0);
  }, [id]);

  const handleFavoriteClick = async () => {
    if (!recipe) return;
    const updatedFavs = await toggleFavorite(recipe._id);
    setIsFavorite(updatedFavs.includes(recipe._id));
    window.dispatchEvent(new Event('storage'));
  };

  const handleDeleteRecipe = async () => {
    if (!recipe) return;
    if (window.confirm(`Are you sure you want to delete "${recipe.name}"?`)) {
      await deleteRecipe(recipe._id);
      navigate('/explore');
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '5rem 0', textAlign: 'center', color: '#64748b' }}>
        Loading recipe details...
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="container" style={{ padding: '5rem 0', textAlign: 'center' }}>
        <h2>Recipe Not Found</h2>
        <Link to="/explore" className="btn btn-primary" style={{ marginTop: '1rem' }}>
          Back to Explore
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '4rem' }}>
      
      {/* Top Action Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <Link to="/explore" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#64748b', fontWeight: '600', textDecoration: 'none' }}>
          <ArrowLeft size={18} /> Back to Search
        </Link>

        {/* Action Buttons: Edit Recipe & Delete Recipe */}
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Link
            to={`/edit-recipe/${recipe._id}`}
            className="btn btn-outline"
            style={{ padding: '0.45rem 1rem', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
          >
            <Edit size={16} /> Edit Recipe
          </Link>
          <button
            onClick={handleDeleteRecipe}
            className="btn"
            style={{
              padding: '0.45rem 1rem',
              fontSize: '0.85rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              background: '#fee2e2',
              color: '#dc2626',
              border: '1px solid #fca5a5',
              cursor: 'pointer'
            }}
          >
            <Trash2 size={16} /> Delete Recipe
          </button>
        </div>
      </div>

      <div style={{
        background: '#ffffff',
        borderRadius: '24px',
        overflow: 'hidden',
        border: '1px solid #e2e8f0',
        boxShadow: '0 8px 30px rgba(0,0,0,0.04)',
        marginBottom: '3.5rem'
      }}>
        {/* Banner image & badge section */}
        <div style={{ position: 'relative', width: '100%', height: '420px' }}>
          <img
            src={recipe.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c'}
            alt={recipe.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            background: 'linear-gradient(to top, rgba(15, 23, 42, 0.9), transparent)',
            padding: '2.5rem 2rem 1.5rem 2rem',
            color: '#ffffff'
          }}>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <span className="badge badge-cuisine">{recipe.cuisine} {recipe.subCuisine ? `• ${recipe.subCuisine}` : ''}</span>
              <span className={`badge ${recipe.category === 'Vegetarian' ? 'badge-veg' : recipe.category === 'Vegan' ? 'badge-vegan' : 'badge-nonveg'}`}>
                {recipe.category}
              </span>
            </div>
            <h1 style={{ fontSize: '2.5rem', color: '#ffffff', marginBottom: '0.5rem' }}>
              {recipe.name}
            </h1>
            <p style={{ color: '#cbd5e1', fontSize: '1.05rem', maxWidth: '800px' }}>
              {recipe.description}
            </p>
          </div>

          <button
            onClick={handleFavoriteClick}
            className={`card-favorite-btn ${isFavorite ? 'active' : ''}`}
            style={{ top: '20px', right: '20px', width: '48px', height: '48px' }}
          >
            <Heart size={24} fill={isFavorite ? '#ef4444' : 'none'} color={isFavorite ? '#ef4444' : '#64748b'} />
          </button>
        </div>

        {/* Recipe Quick Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '1.5rem',
          padding: '1.5rem 2rem',
          background: '#fafaf9',
          borderBottom: '1px solid #e2e8f0'
        }}>
          <div>
            <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: '600', textTransform: 'uppercase' }}>Prep Time</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: '700', fontSize: '1.1rem', color: '#0f172a', marginTop: '0.2rem' }}>
              <Clock size={18} color="#f97316" /> {recipe.preparationTime} mins
            </div>
          </div>

          <div>
            <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: '600', textTransform: 'uppercase' }}>Cook Time</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: '700', fontSize: '1.1rem', color: '#0f172a', marginTop: '0.2rem' }}>
              <Utensils size={18} color="#ea580c" /> {recipe.cookingTime || 15} mins
            </div>
          </div>

          <div>
            <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: '600', textTransform: 'uppercase' }}>Calories</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: '700', fontSize: '1.1rem', color: '#0f172a', marginTop: '0.2rem' }}>
              <Flame size={18} color="#ef4444" /> {recipe.calories} kcal
            </div>
          </div>

          {recipe.externalLink && (
            <div>
              <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: '600', textTransform: 'uppercase' }}>Original Source</span>
              <div style={{ marginTop: '0.2rem' }}>
                <a
                  href={recipe.externalLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: '#f97316', fontWeight: '700', fontSize: '0.95rem' }}
                >
                  View External Recipe <ExternalLink size={14} />
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Content Body Grid */}
        <div style={{ padding: '2.5rem 2rem', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '3rem' }}>
          
          {/* Left Column: Required Ingredients & Grocery Purchase */}
          <div>
            <h3 style={{ fontSize: '1.4rem', color: '#0f172a', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShoppingBag size={20} color="#f97316" /> Ingredients Required
            </h3>

            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
              {recipe.ingredients.map((ing, idx) => (
                <li key={idx} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.6rem 0.9rem',
                  background: '#f8fafc',
                  borderRadius: '10px',
                  border: '1px solid #e2e8f0',
                  fontSize: '0.95rem'
                }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#f97316' }}></span>
                  <span style={{ textTransform: 'capitalize', fontWeight: '500' }}>{ing}</span>
                </li>
              ))}
            </ul>

            {/* Quick Grocery Store Purchase Links */}
            <div style={{ background: '#fff7ed', padding: '1.25rem', borderRadius: '16px', border: '1px solid #ffedd5' }}>
              <h4 style={{ fontSize: '0.95rem', color: '#ea580c', marginBottom: '0.5rem', fontWeight: '700' }}>
                Missing any ingredients?
              </h4>
              <p style={{ fontSize: '0.82rem', color: '#9a3412', marginBottom: '0.75rem' }}>
                Order missing groceries instantly from instant delivery partners:
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <a href={getGroceryLinks(recipe.ingredients[0] || 'groceries').blinkit} target="_blank" rel="noopener noreferrer" className="grocery-btn blinkit" style={{ justifyContent: 'center' }}>
                  Buy on Blinkit <ExternalLink size={12} />
                </a>
                <a href={getGroceryLinks(recipe.ingredients[0] || 'groceries').instamart} target="_blank" rel="noopener noreferrer" className="grocery-btn instamart" style={{ justifyContent: 'center' }}>
                  Buy on Swiggy Instamart <ExternalLink size={12} />
                </a>
                <a href={getGroceryLinks(recipe.ingredients[0] || 'groceries').zepto} target="_blank" rel="noopener noreferrer" className="grocery-btn zepto" style={{ justifyContent: 'center' }}>
                  Buy on Zepto <ExternalLink size={12} />
                </a>
                <a href={getGroceryLinks(recipe.ingredients[0] || 'groceries').bigbasket} target="_blank" rel="noopener noreferrer" className="grocery-btn bigbasket" style={{ justifyContent: 'center' }}>
                  Buy on BigBasket <ExternalLink size={12} />
                </a>
              </div>
            </div>

            {/* Nutrition Facts */}
            {recipe.nutrition && (
              <div style={{ marginTop: '2rem', padding: '1.25rem', background: '#f1f5f9', borderRadius: '16px' }}>
                <h4 style={{ fontSize: '0.95rem', color: '#0f172a', marginBottom: '0.75rem', fontWeight: '700' }}>
                  Nutrition Summary (Per Serving)
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', fontSize: '0.85rem' }}>
                  <div>Protein: <strong>{recipe.nutrition.protein || 'N/A'}</strong></div>
                  <div>Carbs: <strong>{recipe.nutrition.carbs || 'N/A'}</strong></div>
                  <div>Fat: <strong>{recipe.nutrition.fat || 'N/A'}</strong></div>
                  <div>Fiber: <strong>{recipe.nutrition.fiber || 'N/A'}</strong></div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Step-by-Step Instructions */}
          <div>
            <h3 style={{ fontSize: '1.4rem', color: '#0f172a', marginBottom: '1.25rem' }}>
              Step-by-Step Cooking Instructions
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {recipe.instructions.map((step, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: '#ffedd5',
                    color: '#ea580c',
                    fontWeight: '800',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    {idx + 1}
                  </div>
                  <div style={{ paddingTop: '0.35rem', fontSize: '1rem', color: '#334155', lineHeight: '1.6' }}>
                    {step}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Similar Recipe Recommendations */}
      {similarRecipes.length > 0 && (
        <div style={{ marginTop: '4rem' }}>
          <h2 style={{ fontSize: '1.8rem', color: '#0f172a', marginBottom: '1.5rem' }}>
            Similar Recipe Recommendations
          </h2>
          <div className="recipe-grid">
            {similarRecipes.map((sim) => (
              <RecipeCard key={sim._id} recipe={sim} />
            ))}
          </div>
        </div>
      )}

    </div>
  );
};

export default RecipeDetails;
