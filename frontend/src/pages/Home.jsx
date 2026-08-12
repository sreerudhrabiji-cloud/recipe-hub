import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, Utensils, Search, Flame, ArrowRight, HeartHandshake } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import IngredientMatcher from '../components/IngredientMatcher';
import RecipeCard from '../components/RecipeCard';
import { fetchRecipes } from '../services/api';

const cuisinesHighlight = [
  { name: 'Indian', count: 'South & North Specialties', img: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=600&auto=format&fit=crop' },
  { name: 'Chinese', count: 'Stir-Fry & Noodle Bowls', img: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=600&auto=format&fit=crop' },
  { name: 'Italian', count: 'Artisanal Pasta & Pizza', img: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=600&auto=format&fit=crop' },
  { name: 'Mexican', count: 'Tacos, Burritos & Salsas', img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=600&auto=format&fit=crop' },
];

const Home = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const data = await fetchRecipes();
      setRecipes(data);
      setLoading(false);
    };
    loadData();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/explore?search=${encodeURIComponent(searchTerm)}`);
    }
  };

  const filteredRecipes = recipes.filter(r => {
    if (activeCategory === 'All') return true;
    return r.category === activeCategory;
  });

  return (
    <div>
      {/* Hero Section */}
      <section style={{
        background: 'radial-gradient(circle at top right, #ffedd5 0%, #fafaf9 60%)',
        paddingTop: '3.5rem',
        paddingBottom: '4rem',
        borderBottom: '1px solid #e2e8f0'
      }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '900px' }}>
          
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: '#ffffff',
            padding: '0.4rem 1.1rem',
            borderRadius: '999px',
            boxShadow: '0 2px 10px rgba(249, 115, 22, 0.15)',
            marginBottom: '1.25rem',
            border: '1px solid #fed7aa'
          }}>
            <Sparkles size={16} color="#f97316" />
            <span style={{ fontSize: '0.85rem', fontWeight: '700', color: '#ea580c' }}>
              Smart Culinary Engine & Food Waste Reduction
            </span>
          </div>

          <h1 style={{ fontSize: '3rem', color: '#0f172a', marginBottom: '1.25rem', lineHeight: '1.15' }}>
            Turn Available Ingredients Into <span style={{ color: '#f97316' }}>Delicious Recipes</span>
          </h1>

          <p style={{ fontSize: '1.15rem', color: '#475569', marginBottom: '2.5rem', lineHeight: '1.6' }}>
            Search recipes by name or simply tell us what ingredients you already have in your kitchen. We'll generate match percentages, spot missing items, and link you directly to fast delivery grocery stores!
          </p>

          {/* Quick Search Input */}
          <div style={{ maxWidth: '650px', margin: '0 auto 2.5rem auto' }}>
            <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} onSubmit={handleSearchSubmit} />
          </div>

          {/* Feature Badges */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap', fontSize: '0.9rem', color: '#64748b' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Utensils size={16} color="#f97316" /> 10+ Global & Indian Cuisines
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Sparkles size={16} color="#ef4444" /> AI Food Image Recognition
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <HeartHandshake size={16} color="#10b981" /> Direct Blinkit & Instamart Links
            </span>
          </div>

        </div>
      </section>

      {/* Main Container */}
      <div className="container" style={{ marginTop: '3.5rem' }}>
        
        {/* Ingredient Matcher Tool Section */}
        <IngredientMatcher />

        {/* Cuisine Highlight Cards */}
        <div style={{ marginBottom: '3.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1.5rem' }}>
            <div>
              <span style={{ fontSize: '0.85rem', fontWeight: '700', color: '#f97316', textTransform: 'uppercase', letterSpacing: '1px' }}>
                Explore By Region
              </span>
              <h2 style={{ fontSize: '1.8rem', color: '#0f172a' }}>Popular Cuisines</h2>
            </div>
            <Link to="/explore" style={{ color: '#f97316', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              View All <ArrowRight size={16} />
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
            {cuisinesHighlight.map((c) => (
              <Link
                key={c.name}
                to={`/explore?cuisine=${c.name}`}
                style={{
                  position: 'relative',
                  height: '180px',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.08)',
                  display: 'flex',
                  alignItems: 'flex-end',
                  padding: '1.2rem',
                  color: '#ffffff',
                  textDecoration: 'none'
                }}
              >
                <img
                  src={c.img}
                  alt={c.name}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    zIndex: 1,
                    filter: 'brightness(0.65)',
                    transition: 'transform 0.4s ease'
                  }}
                />
                <div style={{ position: 'relative', zIndex: 2 }}>
                  <h3 style={{ fontSize: '1.3rem', color: '#ffffff', marginBottom: '0.2rem' }}>{c.name}</h3>
                  <span style={{ fontSize: '0.8rem', color: '#fed7aa', fontWeight: '500' }}>{c.count}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Featured Recipes Section */}
        <div style={{ marginBottom: '3rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
            <div>
              <span style={{ fontSize: '0.85rem', fontWeight: '700', color: '#f97316', textTransform: 'uppercase', letterSpacing: '1px' }}>
                Handpicked Favorites
              </span>
              <h2 style={{ fontSize: '1.8rem', color: '#0f172a' }}>Featured Recipes</h2>
            </div>

            {/* Dietary filter tabs */}
            <div style={{ display: 'flex', gap: '0.5rem', background: '#f1f5f9', padding: '0.35rem', borderRadius: '999px' }}>
              {['All', 'Vegetarian', 'Non-Vegetarian', 'Vegan'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: '0.4rem 1rem',
                    borderRadius: '999px',
                    fontSize: '0.85rem',
                    fontWeight: '600',
                    border: 'none',
                    background: activeCategory === cat ? '#ffffff' : 'transparent',
                    color: activeCategory === cat ? '#f97316' : '#64748b',
                    boxShadow: activeCategory === cat ? '0 2px 8px rgba(0,0,0,0.06)' : 'none',
                    cursor: 'pointer'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>Loading recipes...</div>
          ) : (
            <div className="recipe-grid">
              {filteredRecipes.map((recipe) => (
                <RecipeCard key={recipe._id} recipe={recipe} />
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Home;
