export const APP_NAME = 'RecipeSwipe';

export const TABS = [
  { id: 'preferences', label: 'Preferences' },
  { id: 'discover', label: 'Discover' },
  { id: 'library', label: 'Recipe Library' },
];

export const DEFAULT_FOLDERS = [
  'Weeknight Dinners',
  'High Protein',
  'Cheap Meals',
  'Meal Prep',
  'Comfort Food',
  'Want to Try',
];

export const DEFAULT_SAVE_FOLDER = 'Want to Try';

export const DEFAULT_PREFERENCES = {
  healthGoal: 'Balanced',
  complexity: [],
  price: [],
  cookTime: '',
  maxCalories: 1200,
  cuisines: [],
  mealTypes: [],
  dietRestrictions: [],
  dislikedIngredients: '',
  favoriteIngredients: '',
  equipment: [],
  spiceTolerance: '',
  cleanupLevels: [],
};

export const HEALTH_GOALS = [
  'Balanced',
  'High Protein',
  'Low Calorie',
  'Vegetarian',
  'Bulking',
  'Cutting',
];

export const COMPLEXITY_OPTIONS = ['Easy', 'Medium', 'Difficult'];
export const PRICE_OPTIONS = ['Cheap', 'Normal', 'Premium'];
export const COOK_TIME_OPTIONS = ['Under 15 min', 'Under 30 min', 'Under 60 min'];
export const CUISINE_OPTIONS = ['American', 'Mexican', 'Italian', 'Asian', 'Mediterranean', 'Indian'];
export const MEAL_TYPE_OPTIONS = ['Breakfast', 'Lunch', 'Dinner', 'Snack', 'Dessert'];
export const DIET_RESTRICTION_OPTIONS = ['Vegan', 'Vegetarian', 'Gluten-Free', 'Dairy-Free', 'Nut-Free'];
export const EQUIPMENT_OPTIONS = ['Microwave', 'Air Fryer', 'Oven', 'Stovetop', 'Blender'];
export const SPICE_TOLERANCE_OPTIONS = ['Mild', 'Medium', 'Spicy'];
export const CLEANUP_LEVEL_OPTIONS = ['One-pan', 'Normal', 'Lots of dishes'];

export const MAX_TOTAL_CARD_FIELDS = 5;
export const MAX_OPTIONAL_CARD_FIELDS = 3;

export const CARD_STAT_OPTIONS = [
  { id: 'complexity', label: 'Complexity' },
  { id: 'calories', label: 'Calories' },
  { id: 'protein', label: 'Protein' },
  { id: 'priceLevel', label: 'Price level' },
  { id: 'cuisine', label: 'Cuisine' },
  { id: 'mealType', label: 'Meal type' },
  { id: 'healthScore', label: 'Health score' },
  { id: 'cleanupLevel', label: 'Cleanup level' },
  { id: 'ingredientCount', label: 'Number of ingredients' },
  { id: 'dietTags', label: 'Diet tags' },
];

export const DEFAULT_CARD_SETTINGS = {
  selectedFields: ['complexity'],
};

export const DEFAULT_PROFILE_PRESETS = [
  { id: 'me', name: 'Me' },
  { id: 'partner', name: 'Partner' },
  { id: 'family', name: 'Family' },
  { id: 'cutting', name: 'Cutting', preferences: { healthGoal: 'Cutting', maxCalories: 650 } },
  { id: 'bulking', name: 'Bulking', preferences: { healthGoal: 'Bulking', maxCalories: 1200 } },
  { id: 'vegetarian', name: 'Vegetarian', preferences: { healthGoal: 'Vegetarian', dietRestrictions: ['Vegetarian'] } },
];

export const LIBRARY_SORT_OPTIONS = [
  { id: 'newest', label: 'Newest' },
  { id: 'fastest', label: 'Fastest' },
  { id: 'lowest-calorie', label: 'Lowest calorie' },
  { id: 'highest-protein', label: 'Highest protein' },
  { id: 'favorites', label: 'Favorites' },
];
