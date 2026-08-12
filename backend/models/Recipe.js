const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a recipe name'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please add a short description'],
    },
    cuisine: {
      type: String,
      required: [true, 'Please specify a cuisine'],
      enum: [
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
        'Other',
      ],
    },
    subCuisine: {
      type: String,
      default: '',
    },
    category: {
      type: String,
      required: [true, 'Please select a food category'],
      enum: ['Vegetarian', 'Non-Vegetarian', 'Vegan'],
    },
    ingredients: {
      type: [String],
      required: [true, 'Please add at least one ingredient'],
    },
    instructions: {
      type: [String],
      required: [true, 'Please add cooking instructions'],
    },
    calories: {
      type: Number,
      required: [true, 'Please specify calories'],
    },
    preparationTime: {
      type: Number,
      required: [true, 'Please specify preparation time in minutes'],
    },
    cookingTime: {
      type: Number,
      default: 0,
    },
    image: {
      type: String,
      default: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c',
    },
    externalLink: {
      type: String,
      default: '',
    },
    nutrition: {
      protein: { type: String, default: 'N/A' },
      carbs: { type: String, default: 'N/A' },
      fat: { type: String, default: 'N/A' },
      fiber: { type: String, default: 'N/A' },
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Recipe', recipeSchema);
