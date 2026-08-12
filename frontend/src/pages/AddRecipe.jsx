import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusCircle, UtensilsCrossed, Link2, Sparkles } from 'lucide-react';
import { createRecipe } from '../services/api';

const AddRecipe = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    cuisine: 'Indian',
    subCuisine: 'North Indian',
    category: 'Vegetarian',
    ingredients: '',
    instructions: '',
    calories: '',
    preparationTime: '',
    cookingTime: '',
    image: '',
    externalLink: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.description || !formData.ingredients || !formData.instructions) {
      setError('Please fill in all required fields marked with *');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        ...formData,
        calories: Number(formData.calories) || 350,
        preparationTime: Number(formData.preparationTime) || 20,
        cookingTime: Number(formData.cookingTime) || 20,
        ingredients: formData.ingredients.split(',').map(i => i.trim()).filter(Boolean),
        instructions: formData.instructions.split('\n').map(i => i.trim()).filter(Boolean),
      };

      await createRecipe(payload);
      setLoading(false);
      navigate('/explore');
    } catch (err) {
      setError(err.message || 'Failed to create recipe');
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '4rem', maxWidth: '800px' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.2rem', color: '#0f172a', marginBottom: '0.5rem' }}>
          Create & Share a New Recipe
        </h1>
        <p style={{ color: '#64748b' }}>
          Add your favorite culinary creation to the SmartRecipe global database!
        </p>
      </div>

      {error && (
        <div style={{ background: '#fee2e2', color: '#b91c1c', padding: '0.9rem 1.2rem', borderRadius: '12px', marginBottom: '1.5rem', fontWeight: '600' }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ background: '#ffffff', padding: '2rem', borderRadius: '24px', border: '1px solid #e2e8f0', boxShadow: '0 8px 30px rgba(0,0,0,0.04)' }}>
        
        {/* Name & Short Description */}
        <div className="form-group">
          <label className="form-label">Recipe Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Paneer Butter Masala, Chicken Curry, Tacos..."
            className="form-input"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Description *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Write a brief enticing summary of this dish..."
            className="form-textarea"
            rows="3"
            required
          />
        </div>

        {/* Cuisines & Dietary Category */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem' }}>
          <div className="form-group">
            <label className="form-label">Cuisine *</label>
            <select name="cuisine" value={formData.cuisine} onChange={handleChange} className="form-select">
              {['Indian', 'Chinese', 'Japanese', 'Korean', 'Asian', 'American', 'Italian', 'Mexican', 'Mediterranean', 'Continental', 'Other'].map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {formData.cuisine === 'Indian' && (
            <div className="form-group">
              <label className="form-label">Sub-Cuisine</label>
              <select name="subCuisine" value={formData.subCuisine} onChange={handleChange} className="form-select">
                {['South Indian', 'North Indian', 'East Indian', 'West Indian'].map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Category *</label>
            <select name="category" value={formData.category} onChange={handleChange} className="form-select">
              <option value="Vegetarian">Vegetarian</option>
              <option value="Non-Vegetarian">Non-Vegetarian</option>
              <option value="Vegan">Vegan</option>
            </select>
          </div>
        </div>

        {/* Ingredients */}
        <div className="form-group">
          <label className="form-label">Ingredients (Comma Separated) *</label>
          <input
            type="text"
            name="ingredients"
            value={formData.ingredients}
            onChange={handleChange}
            placeholder="rice, chicken, onion, tomato, ginger, garlic..."
            className="form-input"
            required
          />
        </div>

        {/* Instructions */}
        <div className="form-group">
          <label className="form-label">Preparation Instructions (One step per line) *</label>
          <textarea
            name="instructions"
            value={formData.instructions}
            onChange={handleChange}
            placeholder={`1. Marinate chicken with yogurt and spices.\n2. Sauté onions in ghee until golden brown.\n3. Simmer for 20 minutes and serve hot.`}
            className="form-textarea"
            rows="5"
            required
          />
        </div>

        {/* Stats: Prep time, cook time, calories */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1.25rem' }}>
          <div className="form-group">
            <label className="form-label">Prep Time (mins)</label>
            <input
              type="number"
              name="preparationTime"
              value={formData.preparationTime}
              onChange={handleChange}
              placeholder="e.g. 20"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Cooking Time (mins)</label>
            <input
              type="number"
              name="cookingTime"
              value={formData.cookingTime}
              onChange={handleChange}
              placeholder="e.g. 30"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Calories (kcal)</label>
            <input
              type="number"
              name="calories"
              value={formData.calories}
              onChange={handleChange}
              placeholder="e.g. 450"
              className="form-input"
            />
          </div>
        </div>

        {/* Image & External Link */}
        <div className="form-group">
          <label className="form-label">Image URL</label>
          <input
            type="url"
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="https://images.unsplash.com/photo-..."
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label className="form-label">External Recipe Link (Optional)</label>
          <input
            type="url"
            name="externalLink"
            value={formData.externalLink}
            onChange={handleChange}
            placeholder="https://example.com/original-recipe"
            className="form-input"
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading}
          style={{ width: '100%', height: '52px', marginTop: '1rem', fontSize: '1rem' }}
        >
          {loading ? 'Publishing Recipe...' : 'Publish Recipe to SmartRecipe'}
        </button>

      </form>
    </div>
  );
};

export default AddRecipe;
