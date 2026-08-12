import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchRecipeById, updateRecipe } from '../services/api';

const EditRecipe = () => {
  const { id } = useParams();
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

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadRecipe = async () => {
      setLoading(true);
      const data = await fetchRecipeById(id);
      if (data) {
        setFormData({
          name: data.name || '',
          description: data.description || '',
          cuisine: data.cuisine || 'Indian',
          subCuisine: data.subCuisine || '',
          category: data.category || 'Vegetarian',
          ingredients: Array.isArray(data.ingredients) ? data.ingredients.join(', ') : data.ingredients || '',
          instructions: Array.isArray(data.instructions) ? data.instructions.join('\n') : data.instructions || '',
          calories: data.calories || '',
          preparationTime: data.preparationTime || '',
          cookingTime: data.cookingTime || '',
          image: data.image || '',
          externalLink: data.externalLink || ''
        });
      }
      setLoading(false);
    };

    loadRecipe();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const payload = {
        ...formData,
        ingredients: formData.ingredients.split(',').map(i => i.trim()).filter(Boolean),
        instructions: formData.instructions.split('\n').map(i => i.trim()).filter(Boolean),
        calories: Number(formData.calories) || 0,
        preparationTime: Number(formData.preparationTime) || 0,
        cookingTime: Number(formData.cookingTime) || 0,
      };

      await updateRecipe(id, payload);
      navigate(`/recipe/${id}`);
    } catch (err) {
      setError(err.message || 'Failed to update recipe');
    }
  };

  if (loading) {
    return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Loading recipe...</div>;
  }

  return (
    <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '4rem', maxWidth: '800px' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.2rem', color: '#0f172a', marginBottom: '0.5rem' }}>
          Edit Recipe
        </h1>
      </div>

      {error && (
        <div style={{ background: '#fee2e2', color: '#b91c1c', padding: '0.9rem', borderRadius: '12px', marginBottom: '1.5rem' }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ background: '#ffffff', padding: '2rem', borderRadius: '24px', border: '1px solid #e2e8f0' }}>
        <div className="form-group">
          <label className="form-label">Recipe Name</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} className="form-input" required />
        </div>

        <div className="form-group">
          <label className="form-label">Short Description</label>
          <textarea name="description" value={formData.description} onChange={handleChange} className="form-textarea" rows="3" required />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
          <div>
            <label className="form-label">Cuisine Region</label>
            <select name="cuisine" value={formData.cuisine} onChange={handleChange} className="form-select">
              <option value="Indian">Indian</option>
              <option value="Chinese">Chinese</option>
              <option value="Japanese">Japanese</option>
              <option value="Korean">Korean</option>
              <option value="Asian">Asian</option>
              <option value="Italian">Italian</option>
              <option value="American">American</option>
              <option value="Mexican">Mexican</option>
              <option value="Mediterranean">Mediterranean</option>
              <option value="Continental">Continental</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="form-label">Dietary Category</label>
            <select name="category" value={formData.category} onChange={handleChange} className="form-select">
              <option value="Vegetarian">Vegetarian</option>
              <option value="Non-Vegetarian">Non-Vegetarian</option>
              <option value="Vegan">Vegan</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
          <div>
            <label className="form-label">Prep Time (mins)</label>
            <input type="number" name="preparationTime" value={formData.preparationTime} onChange={handleChange} className="form-input" required />
          </div>
          <div>
            <label className="form-label">Cook Time (mins)</label>
            <input type="number" name="cookingTime" value={formData.cookingTime} onChange={handleChange} className="form-input" />
          </div>
          <div>
            <label className="form-label">Calories (kcal)</label>
            <input type="number" name="calories" value={formData.calories} onChange={handleChange} className="form-input" required />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Image URL</label>
          <input type="url" name="image" value={formData.image} onChange={handleChange} className="form-input" placeholder="https://images.unsplash.com/..." />
        </div>

        <div className="form-group">
          <label className="form-label">Ingredients (Comma Separated)</label>
          <input type="text" name="ingredients" value={formData.ingredients} onChange={handleChange} className="form-input" required />
        </div>

        <div className="form-group">
          <label className="form-label">Instructions (One step per line)</label>
          <textarea name="instructions" value={formData.instructions} onChange={handleChange} className="form-textarea" rows="5" required />
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%', height: '50px', marginTop: '1rem' }}>
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default EditRecipe;
