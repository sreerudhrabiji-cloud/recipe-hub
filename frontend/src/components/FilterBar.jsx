import React from 'react';
import { Filter, RotateCcw } from 'lucide-react';

const cuisinesList = [
  'All',
  'Indian',
  'Chinese',
  'Japanese',
  'Korean',
  'Asian',
  'American',
  'Italian',
  'Mexican',
  'Mediterranean',
  'Continental',
  'Other'
];

const indianSubCuisines = [
  'All Sub-Cuisines',
  'South Indian',
  'North Indian',
  'East Indian',
  'West Indian'
];

const categoriesList = ['All', 'Vegetarian', 'Non-Vegetarian', 'Vegan'];

const FilterBar = ({
  selectedCuisine,
  setSelectedCuisine,
  selectedSubCuisine,
  setSelectedSubCuisine,
  selectedCategory,
  setSelectedCategory,
  maxPrepTime,
  setMaxPrepTime,
  onReset
}) => {
  return (
    <div style={{
      background: '#ffffff',
      padding: '1.5rem',
      borderRadius: '16px',
      border: '1px solid #e2e8f0',
      marginBottom: '2rem',
      boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '700', fontSize: '1rem', color: '#0f172a' }}>
          <Filter size={18} color="#f97316" />
          <span>Filter & Refine Recipes</span>
        </div>
        <button
          onClick={onReset}
          style={{
            background: 'none',
            border: 'none',
            color: '#64748b',
            fontSize: '0.85rem',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            cursor: 'pointer'
          }}
        >
          <RotateCcw size={14} /> Reset Filters
        </button>
      </div>

      {/* Category Pills (Veg / Non-Veg / Vegan) */}
      <div style={{ marginBottom: '1.25rem' }}>
        <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#64748b', display: 'block', marginBottom: '0.5rem' }}>
          Dietary Category
        </label>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {categoriesList.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '0.45rem 1rem',
                borderRadius: '999px',
                fontSize: '0.85rem',
                fontWeight: '600',
                border: '1.5px solid',
                borderColor: selectedCategory === cat ? '#f97316' : '#e2e8f0',
                background: selectedCategory === cat ? '#ffedd5' : '#ffffff',
                color: selectedCategory === cat ? '#f97316' : '#475569',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Cuisine Pills */}
      <div style={{ marginBottom: '1.25rem' }}>
        <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#64748b', display: 'block', marginBottom: '0.5rem' }}>
          Cuisine Region
        </label>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {cuisinesList.map((c) => (
            <button
              key={c}
              onClick={() => {
                setSelectedCuisine(c);
                if (c !== 'Indian') setSelectedSubCuisine('All Sub-Cuisines');
              }}
              style={{
                padding: '0.4rem 0.85rem',
                borderRadius: '999px',
                fontSize: '0.82rem',
                fontWeight: '600',
                border: '1px solid',
                borderColor: selectedCuisine === c ? '#f97316' : '#e2e8f0',
                background: selectedCuisine === c ? '#f97316' : '#f8fafc',
                color: selectedCuisine === c ? '#ffffff' : '#334155',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Sub-Cuisine Pills (if Indian selected) */}
      {selectedCuisine === 'Indian' && (
        <div style={{ marginBottom: '1.25rem', background: '#fff7ed', padding: '1rem', borderRadius: '12px', border: '1px solid #ffedd5' }}>
          <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#ea580c', display: 'block', marginBottom: '0.5rem' }}>
            Indian Sub-Cuisine Selection
          </label>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {indianSubCuisines.map((sub) => (
              <button
                key={sub}
                onClick={() => setSelectedSubCuisine(sub)}
                style={{
                  padding: '0.35rem 0.8rem',
                  borderRadius: '999px',
                  fontSize: '0.8rem',
                  fontWeight: '600',
                  border: '1px solid',
                  borderColor: selectedSubCuisine === sub ? '#ea580c' : '#fdba74',
                  background: selectedSubCuisine === sub ? '#ea580c' : '#ffffff',
                  color: selectedSubCuisine === sub ? '#ffffff' : '#9a3412',
                  cursor: 'pointer'
                }}
              >
                {sub}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Prep Time Slider */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
          <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#64748b' }}>
            Max Prep Time: <strong style={{ color: '#0f172a' }}>{maxPrepTime} mins</strong>
          </label>
        </div>
        <input
          type="range"
          min="5"
          max="120"
          step="5"
          value={maxPrepTime}
          onChange={(e) => setMaxPrepTime(Number(e.target.value))}
          style={{ width: '100%', accentColor: '#f97316', cursor: 'pointer' }}
        />
      </div>
    </div>
  );
};

export default FilterBar;
