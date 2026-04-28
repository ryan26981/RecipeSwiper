import {
  CARD_STAT_OPTIONS,
  DEFAULT_CARD_SETTINGS,
  DEFAULT_FOLDERS,
  DEFAULT_PREFERENCES,
  DEFAULT_PROFILE_PRESETS,
  DEFAULT_SAVE_FOLDER,
  MAX_OPTIONAL_CARD_FIELDS,
} from './constants';

const STORAGE_KEY = 'recipeswipe:mvp:v1';

const allowedCardFields = new Set(CARD_STAT_OPTIONS.map((field) => field.id));

const slugifyProfileName = (value) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const uniqueStrings = (values) => [...new Set(values.filter(Boolean))];

const sanitizeCardSettings = (cardSettings = {}) => {
  const selectedFields = uniqueStrings(cardSettings.selectedFields || []).filter((field) =>
    allowedCardFields.has(field),
  );

  return {
    ...DEFAULT_CARD_SETTINGS,
    ...cardSettings,
    selectedFields: selectedFields.slice(0, MAX_OPTIONAL_CARD_FIELDS),
  };
};

const sanitizeFolders = (folders = []) => uniqueStrings([...DEFAULT_FOLDERS, ...folders]);

export const createProfile = (name, overrides = {}) => {
  const trimmedName = name.trim() || 'New Profile';

  return {
    id: overrides.id || `${slugifyProfileName(trimmedName) || 'profile'}-${Date.now()}`,
    name: trimmedName,
    preferences: {
      ...DEFAULT_PREFERENCES,
      ...(overrides.preferences || {}),
    },
    savedRecipes: Array.isArray(overrides.savedRecipes) ? overrides.savedRecipes : [],
    hiddenRecipeIds: Array.isArray(overrides.hiddenRecipeIds) ? overrides.hiddenRecipeIds : [],
    favoriteRecipeIds: Array.isArray(overrides.favoriteRecipeIds) ? overrides.favoriteRecipeIds : [],
    folders: sanitizeFolders(overrides.folders),
    cardSettings: sanitizeCardSettings(overrides.cardSettings),
  };
};

const sanitizeProfile = (profile, index) => {
  const fallbackName = profile?.name || `Profile ${index + 1}`;
  const base = createProfile(fallbackName, { id: profile?.id });

  return {
    ...base,
    ...profile,
    preferences: {
      ...DEFAULT_PREFERENCES,
      ...(profile?.preferences || {}),
    },
    // This keeps older localStorage payloads usable if the shape changes later.
    savedRecipes: Array.isArray(profile?.savedRecipes)
      ? profile.savedRecipes
          .filter((item) => item?.recipeId)
          .map((item) => ({
            recipeId: item.recipeId,
            savedAt: item.savedAt || new Date().toISOString(),
            folder: item.folder || DEFAULT_SAVE_FOLDER,
          }))
      : [],
    hiddenRecipeIds: uniqueStrings(Array.isArray(profile?.hiddenRecipeIds) ? profile.hiddenRecipeIds : []),
    favoriteRecipeIds: uniqueStrings(Array.isArray(profile?.favoriteRecipeIds) ? profile.favoriteRecipeIds : []),
    folders: sanitizeFolders(profile?.folders),
    cardSettings: sanitizeCardSettings(profile?.cardSettings),
  };
};

export const createInitialState = () => ({
  activeProfileId: DEFAULT_PROFILE_PRESETS[0].id,
  profiles: DEFAULT_PROFILE_PRESETS.map((preset) => createProfile(preset.name, preset)),
});

export const loadAppState = () => {
  if (typeof window === 'undefined') {
    return createInitialState();
  }

  try {
    const rawState = window.localStorage.getItem(STORAGE_KEY);

    if (!rawState) {
      return createInitialState();
    }

    const parsedState = JSON.parse(rawState);
    const profiles = Array.isArray(parsedState?.profiles)
      ? parsedState.profiles.map((profile, index) => sanitizeProfile(profile, index))
      : createInitialState().profiles;

    const activeProfileId =
      profiles.find((profile) => profile.id === parsedState?.activeProfileId)?.id || profiles[0]?.id;

    return {
      activeProfileId,
      profiles,
    };
  } catch (error) {
    console.error('Failed to load RecipeSwipe state from localStorage.', error);
    return createInitialState();
  }
};

export const saveAppState = (state) => {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};
