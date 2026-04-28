import { useMemo, useState } from 'react';
import { DEFAULT_FOLDERS, LIBRARY_SORT_OPTIONS } from '../lib/constants';

function RecipeLibraryTab({
  profile,
  recipesById,
  onToggleFavorite,
  onDeleteSavedRecipe,
  onAssignFolder,
  onOpenDetails,
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  const favoriteIds = useMemo(() => new Set(profile.favoriteRecipeIds), [profile.favoriteRecipeIds]);

  const filteredRecipes = useMemo(() => {
    const normalizedSearchTerm = searchTerm.trim().toLowerCase();

    const results = profile.savedRecipes
      .map((savedRecipe) => ({
        ...savedRecipe,
        recipe: recipesById[savedRecipe.recipeId],
      }))
      .filter((savedRecipe) => savedRecipe.recipe)
      .filter((savedRecipe) => {
        if (!normalizedSearchTerm) {
          return true;
        }

        const searchableText = [
          savedRecipe.recipe.name,
          savedRecipe.recipe.cuisine,
          savedRecipe.recipe.mealType,
          savedRecipe.recipe.tags.join(' '),
          savedRecipe.recipe.ingredients.join(' '),
          savedRecipe.folder,
        ]
          .join(' ')
          .toLowerCase();

        return searchableText.includes(normalizedSearchTerm);
      });

    return results.sort((left, right) => {
      if (sortBy === 'fastest') {
        return left.recipe.timeMinutes - right.recipe.timeMinutes;
      }

      if (sortBy === 'lowest-calorie') {
        return left.recipe.calories - right.recipe.calories;
      }

      if (sortBy === 'highest-protein') {
        return right.recipe.protein - left.recipe.protein;
      }

      if (sortBy === 'favorites') {
        const favoriteDifference =
          Number(favoriteIds.has(right.recipeId)) - Number(favoriteIds.has(left.recipeId));

        if (favoriteDifference !== 0) {
          return favoriteDifference;
        }
      }

      return new Date(right.savedAt).getTime() - new Date(left.savedAt).getTime();
    });
  }, [favoriteIds, profile.savedRecipes, recipesById, searchTerm, sortBy]);

  return (
    <section className="mx-auto flex max-w-5xl flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">Recipe Library</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
            Your saved recipes stay organized and easy to revisit.
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Search by name, cuisine, tags, ingredients, or folder. Favorites are profile-specific too.
          </p>
        </div>

        <div className="rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-slate-600 shadow-sm">
          {profile.savedRecipes.length} saved · {profile.favoriteRecipeIds.length} favorites
        </div>
      </div>

      <div className="surface-card grid gap-4 px-5 py-5 lg:grid-cols-[1fr_220px]">
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Search saved recipes
          <input
            type="text"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search name, ingredient, cuisine, or folder"
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-slate-400"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Sort by
          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-slate-400"
          >
            {LIBRARY_SORT_OPTIONS.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {profile.savedRecipes.length === 0 ? (
        <div className="surface-card flex flex-col items-center gap-3 px-6 py-12 text-center">
          <div className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white">Empty library</div>
          <h3 className="text-2xl font-semibold text-slate-950">Save a few recipes from Discover first.</h3>
          <p className="max-w-lg text-sm leading-6 text-slate-500">
            Once you swipe right on a recipe, it appears here at the top of your personal library.
          </p>
        </div>
      ) : null}

      {profile.savedRecipes.length > 0 && filteredRecipes.length === 0 ? (
        <div className="surface-card px-6 py-10 text-center">
          <h3 className="text-xl font-semibold text-slate-950">No saved recipes match this search.</h3>
          <p className="mt-2 text-sm text-slate-500">Try a broader search term or switch the sort option.</p>
        </div>
      ) : null}

      <div className="grid gap-4">
        {filteredRecipes.map(({ recipe, recipeId, folder, savedAt }) => {
          const isFavorite = favoriteIds.has(recipeId);

          return (
            <div key={recipeId} className="surface-card px-4 py-4">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
                <button
                  type="button"
                  onClick={() => onOpenDetails(recipe)}
                  className="flex min-w-0 flex-1 items-center gap-4 rounded-[24px] text-left transition hover:bg-slate-50/80"
                >
                  <img
                    src={recipe.images[0]}
                    alt={recipe.name}
                    className="h-24 w-24 rounded-[24px] object-cover"
                  />

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="truncate text-lg font-semibold text-slate-950">{recipe.name}</p>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                        {recipe.timeMinutes} min
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap gap-2">
                      <span className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600">
                        {recipe.cuisine}
                      </span>
                      <span className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600">
                        {recipe.mealType}
                      </span>
                    </div>

                    <p className="mt-3 text-sm text-slate-500">
                      Saved {new Date(savedAt).toLocaleDateString()}
                    </p>
                  </div>
                </button>

                <div className="grid gap-3 lg:min-w-[320px]">
                  <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                    Folder
                    <select
                      value={folder}
                      onChange={(event) => onAssignFolder(recipeId, event.target.value)}
                      className="rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-slate-400"
                    >
                      {[...new Set([...DEFAULT_FOLDERS, ...profile.folders])].map((folderName) => (
                        <option key={folderName} value={folderName}>
                          {folderName}
                        </option>
                      ))}
                    </select>
                  </label>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(recipeId)}
                      className={`rounded-full px-4 py-2.5 text-sm font-medium transition ${
                        isFavorite
                          ? 'bg-rose-100 text-rose-700 hover:bg-rose-200'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {isFavorite ? '★ Favorite' : '☆ Favorite'}
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenDetails(recipe)}
                      className="rounded-full bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
                    >
                      Details
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteSavedRecipe(recipeId)}
                      className="rounded-full bg-white px-4 py-2.5 text-sm font-medium text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default RecipeLibraryTab;
