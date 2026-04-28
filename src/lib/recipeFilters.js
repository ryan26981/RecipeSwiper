import {
  COOK_TIME_OPTIONS,
  DEFAULT_PREFERENCES,
  DIET_RESTRICTION_OPTIONS,
} from './constants';

const cookTimeThresholds = {
  [COOK_TIME_OPTIONS[0]]: 15,
  [COOK_TIME_OPTIONS[1]]: 30,
  [COOK_TIME_OPTIONS[2]]: 60,
};

const spiceOrder = {
  Mild: 1,
  Medium: 2,
  Spicy: 3,
};

const goalMatchers = {
  Balanced: (recipe) => recipe.healthScore >= 72,
  'High Protein': (recipe) => recipe.protein >= 28,
  'Low Calorie': (recipe) => recipe.calories <= 500,
  Vegetarian: (recipe) => recipe.tags.includes('Vegetarian'),
  Bulking: (recipe) => recipe.calories >= 600 && recipe.protein >= 30,
  Cutting: (recipe) => recipe.calories <= 500 && recipe.protein >= 25,
};

const parseCommaList = (text = '') =>
  text
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);

export const getDietTags = (recipe) =>
  recipe.tags.filter((tag) => DIET_RESTRICTION_OPTIONS.includes(tag));

export const formatCardStat = (recipe, fieldId) => {
  switch (fieldId) {
    case 'complexity':
      return recipe.complexity;
    case 'calories':
      return `${recipe.calories} cal`;
    case 'protein':
      return `${recipe.protein}g protein`;
    case 'priceLevel':
      return recipe.priceLevel;
    case 'cuisine':
      return recipe.cuisine;
    case 'mealType':
      return recipe.mealType;
    case 'healthScore':
      return `Health ${recipe.healthScore}`;
    case 'cleanupLevel':
      return recipe.cleanupLevel;
    case 'ingredientCount':
      return `${recipe.ingredients.length} ingredients`;
    case 'dietTags': {
      const dietTags = getDietTags(recipe);
      return dietTags.length ? dietTags.slice(0, 2).join(' · ') : 'General';
    }
    default:
      return '';
  }
};

const matchesSpiceTolerance = (recipe, selectedTolerance) => {
  if (!selectedTolerance) {
    return true;
  }

  return spiceOrder[recipe.spiceTolerance] <= spiceOrder[selectedTolerance];
};

const hasAnySelection = (values) => Array.isArray(values) && values.length > 0;

export const matchesRecipeFilters = (recipe, preferences = DEFAULT_PREFERENCES) => {
  if (hasAnySelection(preferences.complexity) && !preferences.complexity.includes(recipe.complexity)) {
    return false;
  }

  if (hasAnySelection(preferences.price) && !preferences.price.includes(recipe.priceLevel)) {
    return false;
  }

  if (preferences.cookTime && recipe.timeMinutes > cookTimeThresholds[preferences.cookTime]) {
    return false;
  }

  if (preferences.maxCalories && recipe.calories > preferences.maxCalories) {
    return false;
  }

  if (hasAnySelection(preferences.cuisines) && !preferences.cuisines.includes(recipe.cuisine)) {
    return false;
  }

  if (hasAnySelection(preferences.mealTypes) && !preferences.mealTypes.includes(recipe.mealType)) {
    return false;
  }

  if (
    hasAnySelection(preferences.dietRestrictions) &&
    !preferences.dietRestrictions.every((tag) => recipe.tags.includes(tag))
  ) {
    return false;
  }

  if (
    hasAnySelection(preferences.equipment) &&
    !recipe.equipment.some((equipment) => preferences.equipment.includes(equipment))
  ) {
    return false;
  }

  if (hasAnySelection(preferences.cleanupLevels) && !preferences.cleanupLevels.includes(recipe.cleanupLevel)) {
    return false;
  }

  if (!matchesSpiceTolerance(recipe, preferences.spiceTolerance)) {
    return false;
  }

  const dislikedIngredients = parseCommaList(preferences.dislikedIngredients);
  if (dislikedIngredients.some((term) => recipe.ingredients.some((ingredient) => ingredient.toLowerCase().includes(term)))) {
    return false;
  }

  return true;
};

export const scoreRecipeMatch = (recipe, preferences = DEFAULT_PREFERENCES) => {
  let score = 0;

  if (preferences.healthGoal && goalMatchers[preferences.healthGoal]?.(recipe)) {
    score += 5;
  }

  if (hasAnySelection(preferences.cuisines) && preferences.cuisines.includes(recipe.cuisine)) {
    score += 2;
  }

  if (hasAnySelection(preferences.mealTypes) && preferences.mealTypes.includes(recipe.mealType)) {
    score += 2;
  }

  if (hasAnySelection(preferences.complexity) && preferences.complexity.includes(recipe.complexity)) {
    score += 1;
  }

  if (hasAnySelection(preferences.dietRestrictions)) {
    score += preferences.dietRestrictions.filter((tag) => recipe.tags.includes(tag)).length * 2;
  }

  const favoriteIngredients = parseCommaList(preferences.favoriteIngredients);
  favoriteIngredients.forEach((term) => {
    if (recipe.ingredients.some((ingredient) => ingredient.toLowerCase().includes(term))) {
      score += 1.5;
    }
  });

  score += recipe.healthScore / 100;

  return score;
};

export const getDiscoverRecipes = (recipes, profile) => {
  if (!profile) {
    return [];
  }

  const savedIds = new Set(profile.savedRecipes.map((item) => item.recipeId));
  const hiddenIds = new Set(profile.hiddenRecipeIds);

  return recipes
    .filter((recipe) => !savedIds.has(recipe.id) && !hiddenIds.has(recipe.id))
    .filter((recipe) => matchesRecipeFilters(recipe, profile.preferences))
    .sort((left, right) => {
      const scoreDifference = scoreRecipeMatch(right, profile.preferences) - scoreRecipeMatch(left, profile.preferences);

      if (scoreDifference !== 0) {
        return scoreDifference;
      }

      return left.timeMinutes - right.timeMinutes;
    });
};
