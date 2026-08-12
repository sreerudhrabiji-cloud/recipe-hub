const express = require('express');
const router = express.Router();
const {
  getRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
  matchIngredients,
  getSimilarRecipes,
} = require('../controllers/recipeController');
const { protect } = require('../middleware/authMiddleware');

// Ingredient matcher route
router.post('/match-ingredients', matchIngredients);

// Similar recipes route
router.get('/:id/similar', getSimilarRecipes);

// Recipe CRUD routes
router.route('/')
  .get(getRecipes)
  .post(protect, createRecipe);

router.route('/:id')
  .get(getRecipeById)
  .put(protect, updateRecipe)
  .delete(protect, deleteRecipe);

module.exports = router;
