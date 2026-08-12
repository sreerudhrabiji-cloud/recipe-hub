import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import RecipeCard from '../components/RecipeCard';
import { fetchRecipes } from '../services/api';

const Explore = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [selectedCuisine, setSelectedCuisine] = useState(searchParams.get('cuisine') || 'All');
  const [selectedSubCuisine, setSelectedSubCuisine] = useState(searchParams.get('subCuisine') || 'All Sub-Cuisines');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const [maxPrepTime, setMaxPrepTime] = useState(120);
  
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Sync state ONLY when URL parameters change due to external navigation
  const lastUrlParamsRef = useRef(searchParams.toString());
  useEffect(() => {
    const currentUrlParams = searchParams.toString();
    if (currentUrlParams !== lastUrlParamsRef.current) {
      lastUrlParamsRef.current = currentUrlParams;
      setSearchTerm(searchParams.get('search') || '');
      setSelectedCuisine(searchParams.get('cuisine') || 'All');
      setSelectedSubCuisine(searchParams.get('subCuisine') || 'All Sub-Cuisines');
      setSelectedCategory(searchParams.get('category') || 'All');
    }
  }, [searchParams]);

  // Debounce search term & fetch with race condition protection
  const latestRequestId = useRef(0);

  useEffect(() => {
    const requestId = ++latestRequestId.current;
    setLoading(true);

    const timer = setTimeout(async () => {
      const params = {
        search: searchTerm.trim() ? searchTerm.trim() : undefined,
        cuisine: selectedCuisine !== 'All' ? selectedCuisine : undefined,
        subCuisine: selectedSubCuisine !== 'All Sub-Cuisines' ? selectedSubCuisine : undefined,
        category: selectedCategory !== 'All' ? selectedCategory : undefined,
        maxPrepTime: maxPrepTime < 120 ? maxPrepTime : undefined
      };

      try {
        let data = await fetchRecipes(params);

        // Smart fallback: If specific search term was typed but 0 results returned due to selected cuisine/category filter, try searching all recipes
        if ((!data || data.length === 0) && searchTerm.trim() !== '') {
          const fallbackData = await fetchRecipes({ search: searchTerm.trim() });
          if (fallbackData && fallbackData.length > 0) {
            data = fallbackData;
          }
        }

        // Only update state if this is still the latest request dispatched
        if (requestId === latestRequestId.current) {
          setRecipes(data || []);
          setLoading(false);
        }
      } catch (err) {
        if (requestId === latestRequestId.current) {
          setLoading(false);
        }
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [searchTerm, selectedCuisine, selectedSubCuisine, selectedCategory, maxPrepTime]);

  const handleSearchSubmit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    const newParams = {};
    if (searchTerm.trim()) newParams.search = searchTerm.trim();
    if (selectedCuisine && selectedCuisine !== 'All') newParams.cuisine = selectedCuisine;
    if (selectedSubCuisine && selectedSubCuisine !== 'All Sub-Cuisines') newParams.subCuisine = selectedSubCuisine;
    if (selectedCategory && selectedCategory !== 'All') newParams.category = selectedCategory;
    setSearchParams(newParams);
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCuisine('All');
    setSelectedSubCuisine('All Sub-Cuisines');
    setSelectedCategory('All');
    setMaxPrepTime(120);
    setSearchParams({});
  };

  return (
    <div className="container" style={{ paddingTop: '2.5rem' }}>
      <div style={{ marginBottom: '2rem', textAlign: 'center', maxWidth: '700px', margin: '0 auto 2.5rem auto' }}>
        <h1 style={{ fontSize: '2.4rem', color: '#0f172a', marginBottom: '0.75rem' }}>
          Explore Culinary Recipes
        </h1>
        <p style={{ color: '#64748b', fontSize: '1rem' }}>
          Browse recipes across Indian (South, North, East, West), Asian, Italian, Chinese, American and more!
        </p>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} onSubmit={handleSearchSubmit} />
      </div>

      {/* Filter Options */}
      <FilterBar
        selectedCuisine={selectedCuisine}
        setSelectedCuisine={setSelectedCuisine}
        selectedSubCuisine={selectedSubCuisine}
        setSelectedSubCuisine={setSelectedSubCuisine}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        maxPrepTime={maxPrepTime}
        setMaxPrepTime={setMaxPrepTime}
        onReset={handleResetFilters}
      />

      {/* Results Section */}
      <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '0.95rem', fontWeight: '600', color: '#475569' }}>
          Showing <strong>{recipes.length}</strong> recipes found
        </span>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: '#64748b' }}>
          Fetching matching recipes...
        </div>
      ) : recipes.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '4rem 2rem',
          background: '#ffffff',
          borderRadius: '20px',
          border: '1px dashed #cbd5e1'
        }}>
          <h3 style={{ fontSize: '1.3rem', color: '#0f172a', marginBottom: '0.5rem' }}>No recipes match your criteria</h3>
          <p style={{ color: '#64748b', marginBottom: '1.5rem' }}>Try clearing filters or searching for alternative ingredients!</p>
          <button onClick={handleResetFilters} className="btn btn-primary">
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="recipe-grid">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe._id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Explore;
