import { useEffect, useMemo, useState } from 'react';
import BottomNav from './components/BottomNav';
import DiscoverTab from './components/DiscoverTab';
import PreferencesTab from './components/PreferencesTab';
import RecipeDetailSheet from './components/RecipeDetailSheet';
import RecipeLibraryTab from './components/RecipeLibraryTab';
import { mockRecipes } from './data/mockRecipes';
import { APP_NAME, DEFAULT_SAVE_FOLDER } from './lib/constants';
import { getDiscoverRecipes } from './lib/recipeFilters';
import { createProfile, loadAppState, saveAppState } from './lib/storage';

const toggleId = (values, nextValue) =>
  values.includes(nextValue) ? values.filter((value) => value !== nextValue) : [nextValue, ...values];

function App() {
  const [appState, setAppState] = useState(loadAppState);
  const [activeTab, setActiveTab] = useState('discover');
  const [detailRecipe, setDetailRecipe] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  useEffect(() => {
    saveAppState(appState);
  }, [appState]);

  useEffect(() => {
    if (isDetailOpen || !detailRecipe) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      setDetailRecipe(null);
    }, 220);

    return () => window.clearTimeout(timeoutId);
  }, [detailRecipe, isDetailOpen]);

  const currentProfile =
    appState.profiles.find((profile) => profile.id === appState.activeProfileId) || appState.profiles[0];

  const recipesById = useMemo(
    () => Object.fromEntries(mockRecipes.map((recipe) => [recipe.id, recipe])),
    [],
  );

  const discoverRecipes = useMemo(
    () => getDiscoverRecipes(mockRecipes, currentProfile),
    [currentProfile],
  );

  const updateCurrentProfile = (updater) => {
    setAppState((previousState) => ({
      ...previousState,
      profiles: previousState.profiles.map((profile) =>
        profile.id === previousState.activeProfileId ? updater(profile) : profile,
      ),
    }));
  };

  const handleSwitchProfile = (profileId) => {
    setAppState((previousState) => ({
      ...previousState,
      activeProfileId: profileId,
    }));
  };

  const handleCreateProfile = (name) => {
    const nextProfile = createProfile(name);

    setAppState((previousState) => ({
      activeProfileId: nextProfile.id,
      profiles: [...previousState.profiles, nextProfile],
    }));
  };

  const handleUpdatePreferences = (updater) => {
    updateCurrentProfile((profile) => ({
      ...profile,
      preferences: typeof updater === 'function' ? updater(profile.preferences) : updater,
    }));
  };

  const handleUpdateCardSettings = (updater) => {
    updateCurrentProfile((profile) => ({
      ...profile,
      cardSettings: typeof updater === 'function' ? updater(profile.cardSettings) : updater,
    }));
  };

  const handleSaveRecipe = (recipeId) => {
    updateCurrentProfile((profile) => {
      const existingEntry = profile.savedRecipes.find((item) => item.recipeId === recipeId);
      const remainingEntries = profile.savedRecipes.filter((item) => item.recipeId !== recipeId);

      return {
        ...profile,
        // Discover is derived from saved + hidden ids, so saving instantly removes the card from the stack.
        savedRecipes: [
          {
            recipeId,
            savedAt: new Date().toISOString(),
            folder: existingEntry?.folder || DEFAULT_SAVE_FOLDER,
          },
          ...remainingEntries,
        ],
        hiddenRecipeIds: profile.hiddenRecipeIds.filter((id) => id !== recipeId),
      };
    });
  };

  const handleHideRecipe = (recipeId) => {
    updateCurrentProfile((profile) => ({
      ...profile,
      hiddenRecipeIds: profile.hiddenRecipeIds.includes(recipeId)
        ? profile.hiddenRecipeIds
        : [...profile.hiddenRecipeIds, recipeId],
    }));
  };

  const handleResetHiddenRecipes = () => {
    updateCurrentProfile((profile) => ({
      ...profile,
      hiddenRecipeIds: [],
    }));
  };

  const handleToggleFavorite = (recipeId) => {
    updateCurrentProfile((profile) => ({
      ...profile,
      favoriteRecipeIds: toggleId(profile.favoriteRecipeIds, recipeId),
    }));
  };

  const handleDeleteSavedRecipe = (recipeId) => {
    updateCurrentProfile((profile) => ({
      ...profile,
      savedRecipes: profile.savedRecipes.filter((item) => item.recipeId !== recipeId),
      favoriteRecipeIds: profile.favoriteRecipeIds.filter((id) => id !== recipeId),
    }));
  };

  const handleAssignFolder = (recipeId, folderName) => {
    updateCurrentProfile((profile) => ({
      ...profile,
      savedRecipes: profile.savedRecipes.map((item) =>
        item.recipeId === recipeId ? { ...item, folder: folderName } : item,
      ),
    }));
  };

  const openRecipeDetails = (recipe) => {
    setDetailRecipe(recipe);
    setIsDetailOpen(true);
  };

  const closeRecipeDetails = () => {
    setIsDetailOpen(false);
  };

  return (
    <div className="min-h-screen text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col pb-28 pt-5">
        <header className="px-4 sm:px-6">
          <div className="surface-card flex flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">{APP_NAME}</p>
              <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
                Discover, save, and revisit great meals.
              </h1>
            </div>

            <div className="rounded-[24px] bg-slate-900 px-4 py-3 text-white shadow-lg shadow-slate-900/10">
              <p className="text-xs uppercase tracking-[0.25em] text-white/60">Active profile</p>
              <div className="mt-1 flex items-center gap-3">
                <p className="text-lg font-semibold">{currentProfile?.name}</p>
                <span className="rounded-full bg-white/10 px-3 py-1 text-sm text-white/80">
                  {currentProfile?.savedRecipes.length || 0} saved
                </span>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 pb-6 pt-4 sm:px-6">
          {activeTab === 'preferences' && (
            <PreferencesTab
              profile={currentProfile}
              profiles={appState.profiles}
              onSwitchProfile={handleSwitchProfile}
              onCreateProfile={handleCreateProfile}
              onUpdatePreferences={handleUpdatePreferences}
              onUpdateCardSettings={handleUpdateCardSettings}
            />
          )}

          {activeTab === 'discover' && (
            <DiscoverTab
              profile={currentProfile}
              recipes={discoverRecipes}
              onSaveRecipe={handleSaveRecipe}
              onHideRecipe={handleHideRecipe}
              onOpenDetails={openRecipeDetails}
              onResetHiddenRecipes={handleResetHiddenRecipes}
            />
          )}

          {activeTab === 'library' && (
            <RecipeLibraryTab
              profile={currentProfile}
              recipesById={recipesById}
              onToggleFavorite={handleToggleFavorite}
              onDeleteSavedRecipe={handleDeleteSavedRecipe}
              onAssignFolder={handleAssignFolder}
              onOpenDetails={openRecipeDetails}
            />
          )}
        </main>

        <BottomNav activeTab={activeTab} onChange={setActiveTab} />

        <RecipeDetailSheet recipe={detailRecipe} isOpen={isDetailOpen} onClose={closeRecipeDetails} />
      </div>
    </div>
  );
}

export default App;
