import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { fetchRecipes } from '../services/api';

const SearchBar = ({
  searchTerm,
  setSearchTerm,
  onSubmit,
  placeholder = "Search recipes by name or ingredient (e.g. Chicken, Biryani, Dosa, Pizza)..."
}) => {
  const navigate = useNavigate();
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const containerRef = useRef(null);

  // Fetch suggestions as user types
  useEffect(() => {
    if (!searchTerm || searchTerm.trim().length < 1) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const results = await fetchRecipes({ search: searchTerm.trim() });
        setSuggestions((results || []).slice(0, 5));
        setShowSuggestions(true);
      } catch (err) {
        setSuggestions([]);
      }
    }, 150);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setShowSuggestions(false);
    if (onSubmit) {
      onSubmit(e);
    } else if (searchTerm.trim()) {
      navigate(`/explore?search=${encodeURIComponent(searchTerm.trim())}`);
    }
  };

  const handleSelectSuggestion = (recipe) => {
    setShowSuggestions(false);
    navigate(`/recipe/${recipe._id}`);
  };

  return (
    <div ref={containerRef} style={{ position: 'relative', width: '100%' }}>
      <form onSubmit={handleSubmit} style={{ position: 'relative', width: '100%' }}>
        <button
          type="submit"
          title="Search"
          style={{
            position: 'absolute',
            top: '50%',
            left: '0.8rem',
            transform: 'translateY(-50%)',
            background: 'transparent',
            border: 'none',
            color: '#94a3b8',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            padding: '0.5rem',
            borderRadius: '50%',
            zIndex: 2,
            transition: 'color 0.2s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.color = '#f97316'}
          onMouseLeave={(e) => e.currentTarget.style.color = '#94a3b8'}
        >
          <Search size={20} />
        </button>

        <input
          type="text"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            if (!showSuggestions && e.target.value.trim().length >= 2) {
              setShowSuggestions(true);
            }
          }}
          onFocus={() => {
            if (searchTerm.trim().length >= 2 && suggestions.length > 0) {
              setShowSuggestions(true);
            }
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setShowSuggestions(false);
            }
          }}
          placeholder={placeholder}
          className="form-input"
          style={{
            paddingLeft: '3.4rem',
            paddingRight: searchTerm ? '3.2rem' : '1.2rem',
            height: '54px',
            borderRadius: '999px',
            fontSize: '1rem',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
            border: '1.5px solid #e2e8f0',
            background: '#ffffff'
          }}
        />

        {searchTerm && (
          <button
            type="button"
            onClick={() => {
              setSearchTerm('');
              setShowSuggestions(false);
            }}
            title="Clear search"
            style={{
              position: 'absolute',
              top: '50%',
              right: '1.2rem',
              transform: 'translateY(-50%)',
              background: '#f1f5f9',
              border: 'none',
              borderRadius: '50%',
              width: '28px',
              height: '28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#64748b',
              cursor: 'pointer',
              zIndex: 2
            }}
          >
            <X size={16} />
          </button>
        )}
      </form>

      {/* Autocomplete Live Suggestions Popup Dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <div style={{
          position: 'absolute',
          top: 'calc(100% + 8px)',
          left: 0,
          right: 0,
          background: '#ffffff',
          borderRadius: '20px',
          boxShadow: '0 12px 36px rgba(0, 0, 0, 0.12)',
          border: '1px solid #e2e8f0',
          zIndex: 100,
          overflow: 'hidden'
        }}>
          <div style={{
            padding: '0.65rem 1.25rem',
            background: '#fafaf9',
            borderBottom: '1px solid #f1f5f9',
            fontSize: '0.75rem',
            fontWeight: '700',
            color: '#94a3b8',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            Matching Recipe Suggestions
          </div>

          <div style={{ maxHeight: '340px', overflowY: 'auto' }}>
            {suggestions.map((recipe) => (
              <div
                key={recipe._id}
                onClick={() => handleSelectSuggestion(recipe)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '0.8rem 1.25rem',
                  cursor: 'pointer',
                  borderBottom: '1px solid #f8fafc',
                  transition: 'background 0.15s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#fff7ed'}
                onMouseLeave={(e) => e.currentTarget.style.background = '#ffffff'}
              >
                <img
                  src={recipe.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c'}
                  alt={recipe.name}
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '10px',
                    objectFit: 'cover',
                    flexShrink: 0
                  }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: '700', fontSize: '0.95rem', color: '#0f172a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {recipe.name}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#64748b', display: 'flex', gap: '0.5rem', marginTop: '0.15rem' }}>
                    <span style={{ color: '#ea580c', fontWeight: '600' }}>{recipe.cuisine}</span>
                    <span>•</span>
                    <span>{recipe.category}</span>
                  </div>
                </div>
                <ArrowRight size={16} color="#f97316" />
              </div>
            ))}
          </div>

          <button
            onClick={handleSubmit}
            style={{
              width: '100%',
              padding: '0.8rem 1.25rem',
              background: '#fafaf9',
              border: 'none',
              borderTop: '1px solid #f1f5f9',
              color: '#f97316',
              fontWeight: '700',
              fontSize: '0.85rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.4rem'
            }}
          >
            View all results for "{searchTerm}" <ArrowRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
