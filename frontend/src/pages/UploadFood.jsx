import React, { useState } from 'react';
import { Camera, Upload, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { recognizeFoodImage, fetchRecipes } from '../services/api';
import RecipeCard from '../components/RecipeCard';

const UploadFood = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  const [matchingRecipes, setMatchingRecipes] = useState([]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      setAiResult(null);
      setMatchingRecipes([]);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage && !previewUrl) return;

    setAnalyzing(true);
    try {
      // Run AI recognition engine
      const prediction = await recognizeFoodImage(selectedImage);
      setAiResult(prediction);

      // Search database for matching food name
      let recipes = await fetchRecipes({ search: prediction.foodName });
      if (!recipes || recipes.length === 0) {
        // Fallback: search by main dish word (e.g. "Biryani", "Dosa", "Pizza", "Masala")
        const words = prediction.foodName.split(' ').filter(w => w.length > 3);
        for (const word of words) {
          recipes = await fetchRecipes({ search: word });
          if (recipes && recipes.length > 0) break;
        }
      }
      setMatchingRecipes(recipes || []);
    } catch (err) {
      console.error('Error analyzing image:', err);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '4rem', maxWidth: '900px' }}>
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          background: '#ffedd5',
          color: '#ea580c',
          padding: '0.4rem 1.1rem',
          borderRadius: '999px',
          fontWeight: '700',
          fontSize: '0.85rem',
          marginBottom: '1rem'
        }}>
          <Camera size={16} /> AI Food Image Recognition
        </div>
        <h1 style={{ fontSize: '2.4rem', color: '#0f172a', marginBottom: '0.5rem' }}>
          Upload Food Photo to Discover Recipe
        </h1>
        <p style={{ color: '#64748b', fontSize: '1.05rem' }}>
          Take or upload a picture of any prepared dish or meal. Our computer vision AI will identify the food item and retrieve the exact recipe!
        </p>
      </div>

      {/* Upload Dropzone */}
      <div style={{
        background: '#ffffff',
        padding: '2.5rem 2rem',
        borderRadius: '24px',
        border: '2px dashed #fdba74',
        textAlign: 'center',
        boxShadow: '0 8px 30px rgba(0,0,0,0.03)',
        marginBottom: '2.5rem'
      }}>
        {previewUrl ? (
          <div style={{ marginBottom: '1.5rem' }}>
            <img
              src={previewUrl}
              alt="Food Preview"
              style={{ maxWidth: '360px', maxHeight: '260px', borderRadius: '16px', objectFit: 'cover', boxShadow: '0 4px 14px rgba(0,0,0,0.1)' }}
            />
          </div>
        ) : (
          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              background: '#ffedd5',
              color: '#f97316',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem auto'
            }}>
              <Upload size={32} />
            </div>
            <h3 style={{ fontSize: '1.25rem', color: '#0f172a', marginBottom: '0.25rem' }}>
              Drag & Drop Food Photo Here
            </h3>
            <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Supports JPG, PNG, WEBP food images</p>
          </div>
        )}

        <input
          type="file"
          accept="image/*"
          id="food-image-input"
          onChange={handleImageChange}
          style={{ display: 'none' }}
        />

        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <label htmlFor="food-image-input" className="btn btn-outline" style={{ cursor: 'pointer' }}>
            {previewUrl ? 'Choose Another Image' : 'Select Photo from Computer'}
          </label>

          {previewUrl && (
            <button onClick={handleAnalyze} className="btn btn-primary" disabled={analyzing}>
              {analyzing ? (
                <>Analyzing with AI...</>
              ) : (
                <>
                  <Sparkles size={16} /> Identify Food & Get Recipe
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* AI Analysis Prediction Result */}
      {aiResult && (
        <div style={{
          background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
          borderRadius: '24px',
          padding: '2rem',
          border: '1px solid #bbf7d0',
          marginBottom: '3rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <CheckCircle2 size={24} color="#16a34a" />
              <h2 style={{ fontSize: '1.6rem', color: '#14532d', margin: 0 }}>
                AI Dish Identified: <span style={{ color: '#16a34a' }}>{aiResult.foodName}</span>
              </h2>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', fontSize: '0.95rem', color: '#166534', fontWeight: '600', marginBottom: '1.25rem' }}>
            <div>AI Confidence: <strong>{Math.round(aiResult.confidence * 100)}%</strong></div>
            <div>Detected Cuisine: <strong>{aiResult.cuisine}</strong></div>
            <div>Category: <strong>{aiResult.category}</strong></div>
          </div>

          {/* Dish Selection / Refinement */}
          {aiResult.allCandidates && aiResult.allCandidates.length > 0 && (
            <div style={{
              background: '#ffffff',
              padding: '1rem 1.25rem',
              borderRadius: '16px',
              marginBottom: '1.5rem',
              border: '1px solid #bbf7d0',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              flexWrap: 'wrap'
            }}>
              <label style={{ fontSize: '0.9rem', fontWeight: '700', color: '#14532d' }}>
                Not the right dish? Change detected dish:
              </label>
              <select
                value={aiResult.foodName}
                onChange={async (e) => {
                  const newDish = e.target.value;
                  setAiResult(prev => ({ ...prev, foodName: newDish }));
                  setAnalyzing(true);
                  let recipes = await fetchRecipes({ search: newDish });
                  if (!recipes || recipes.length === 0) {
                    const words = newDish.split(' ').filter(w => w.length > 3);
                    for (const word of words) {
                      recipes = await fetchRecipes({ search: word });
                      if (recipes && recipes.length > 0) break;
                    }
                  }
                  setMatchingRecipes(recipes || []);
                  setAnalyzing(false);
                }}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '10px',
                  border: '1px solid #86efac',
                  fontSize: '0.95rem',
                  fontWeight: '600',
                  color: '#14532d',
                  background: '#f0fdf4',
                  cursor: 'pointer'
                }}
              >
                {aiResult.allCandidates.map(candidate => (
                  <option key={candidate} value={candidate}>{candidate}</option>
                ))}
              </select>
            </div>
          )}

          <h3 style={{ fontSize: '1.25rem', color: '#14532d', marginBottom: '1rem' }}>
            Matching Recipes Found in Database:
          </h3>

          {matchingRecipes.length === 0 ? (
            <div style={{ color: '#166534', padding: '1rem', background: '#ffffff', borderRadius: '12px' }}>
              No exact recipe match found. Try selecting another dish from the dropdown above!
            </div>
          ) : (
            <div className="recipe-grid">
              {matchingRecipes.map((recipe) => (
                <RecipeCard key={recipe._id} recipe={recipe} />
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
};

export default UploadFood;
