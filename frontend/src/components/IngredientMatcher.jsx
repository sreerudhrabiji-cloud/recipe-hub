import React, { useState } from 'react';
import { Sparkles, ShoppingBag, ArrowRight, CheckCircle, AlertTriangle, ExternalLink } from 'lucide-react';
import { matchUserIngredients, getGroceryLinks } from '../services/api';
import RecipeCard from './RecipeCard';

const IngredientMatcher = () => {
  const [inputString, setInputString] = useState('rice, chicken, onion');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleMatch = async (e) => {
    e.preventDefault();
    if (!inputString.trim()) return;

    setLoading(true);
    const userIngs = inputString.split(',').map(i => i.trim()).filter(Boolean);
    const data = await matchUserIngredients(userIngs);
    setResults(data);
    setLoading(false);
    setHasSearched(true);
  };

  return (
    <div style={{
      background: 'linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%)',
      borderRadius: '24px',
      padding: '2.5rem 2rem',
      border: '1px solid #fed7aa',
      marginBottom: '3rem',
      boxShadow: '0 12px 32px rgba(249, 115, 22, 0.08)'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          background: '#ffffff',
          padding: '0.4rem 1rem',
          borderRadius: '999px',
          color: '#ea580c',
          fontWeight: '700',
          fontSize: '0.85rem',
          marginBottom: '1rem',
          boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
        }}>
          <Sparkles size={16} /> Zero Waste Ingredient Matcher
        </div>

        <h2 style={{ fontSize: '2rem', marginBottom: '0.75rem', color: '#431407' }}>
          What ingredients do you have in your kitchen?
        </h2>
        <p style={{ color: '#9a3412', marginBottom: '1.75rem', fontSize: '1rem' }}>
          Enter the ingredients currently available in your fridge or pantry. We will calculate recipe match percentages and tell you exactly what is missing!
        </p>

        <form onSubmit={handleMatch} style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <input
            type="text"
            value={inputString}
            onChange={(e) => setInputString(e.target.value)}
            placeholder="Type ingredients separated by commas (e.g. rice, tomato, onion, garlic)..."
            className="form-input"
            style={{
              flex: 1,
              minWidth: '280px',
              height: '56px',
              borderRadius: '999px',
              border: '2px solid #fdba74',
              paddingLeft: '1.5rem',
              fontSize: '1rem',
              background: '#ffffff'
            }}
          />
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            style={{ height: '56px', padding: '0 2rem', fontSize: '1rem' }}
          >
            {loading ? 'Matching...' : 'Find Recipes Now'}
          </button>
        </form>
      </div>

      {/* Match Results */}
      {hasSearched && (
        <div style={{ marginTop: '2.5rem' }}>
          <h3 style={{ fontSize: '1.4rem', marginBottom: '1.25rem', color: '#431407', textAlign: 'center' }}>
            Found {results.length} Recipes Matched to Your Ingredients
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {results.map(({ recipe, matchPercentage, availableIngredients, missingIngredients }) => (
              <div
                key={recipe._id}
                style={{
                  background: '#ffffff',
                  borderRadius: '20px',
                  padding: '1.5rem',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '1.5rem',
                  alignItems: 'center'
                }}
              >
                {/* Left: Recipe Overview */}
                <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
                  <img
                    src={recipe.image}
                    alt={recipe.name}
                    style={{ width: '110px', height: '110px', borderRadius: '16px', objectFit: 'cover' }}
                  />
                  <div>
                    <span className="badge badge-cuisine" style={{ marginBottom: '0.4rem' }}>
                      {recipe.cuisine} • {recipe.category}
                    </span>
                    <h4 style={{ fontSize: '1.25rem', color: '#0f172a', marginBottom: '0.25rem' }}>
                      {recipe.name}
                    </h4>
                    
                    {/* Match percentage pill */}
                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      background: matchPercentage >= 70 ? '#dcfce7' : matchPercentage >= 40 ? '#fef3c7' : '#fee2e2',
                      color: matchPercentage >= 70 ? '#15803d' : matchPercentage >= 40 ? '#b45309' : '#b91c1c',
                      padding: '0.3rem 0.75rem',
                      borderRadius: '999px',
                      fontWeight: '800',
                      fontSize: '0.85rem'
                    }}>
                      <CheckCircle size={16} /> {matchPercentage}% Ingredient Match
                    </div>
                  </div>
                </div>

                {/* Middle: Available vs Missing Breakdown */}
                <div style={{ fontSize: '0.88rem' }}>
                  <div style={{ marginBottom: '0.6rem' }}>
                    <strong style={{ color: '#16a34a', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <CheckCircle size={15} /> Available ({availableIngredients.length}):
                    </strong>
                    <span style={{ color: '#475569' }}>
                      {availableIngredients.length > 0 ? availableIngredients.join(', ') : 'None'}
                    </span>
                  </div>

                  {missingIngredients.length > 0 ? (
                    <div>
                      <strong style={{ color: '#dc2626', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <AlertTriangle size={15} /> Missing ({missingIngredients.length}):
                      </strong>
                      <span style={{ color: '#475569' }}>
                        {missingIngredients.join(', ')}
                      </span>
                    </div>
                  ) : (
                    <div style={{ color: '#16a34a', fontWeight: '600' }}>
                      🎉 You have 100% of all required ingredients!
                    </div>
                  )}
                </div>

                {/* Right: Grocery Links & View */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', justifyContent: 'center' }}>
                  {missingIngredients.length > 0 && (
                    <div>
                      <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '700', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>
                        Buy Missing Ingredients On:
                      </span>
                      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                        {missingIngredients.slice(0, 2).map((ing) => {
                          const links = getGroceryLinks(ing);
                          return (
                            <div key={ing} style={{ display: 'flex', gap: '0.3rem' }}>
                              <a href={links.blinkit} target="_blank" rel="noopener noreferrer" className="grocery-btn blinkit">
                                Blinkit ({ing}) <ExternalLink size={10} />
                              </a>
                              <a href={links.instamart} target="_blank" rel="noopener noreferrer" className="grocery-btn instamart">
                                Instamart <ExternalLink size={10} />
                              </a>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <a
                    href={`/recipe/${recipe._id}`}
                    className="btn btn-primary"
                    style={{ textDecoration: 'none', textAlign: 'center', padding: '0.6rem 1.2rem', fontSize: '0.9rem' }}
                  >
                    View Full Recipe <ArrowRight size={16} />
                  </a>
                </div>

              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default IngredientMatcher;
