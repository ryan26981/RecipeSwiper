import RecipeCard from './RecipeCard';

function DiscoverTab({ profile, recipes, onSaveRecipe, onHideRecipe, onOpenDetails, onResetHiddenRecipes }) {
  const activeRecipe = recipes[0];

  return (
    <section className="mx-auto flex h-full max-w-5xl flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">Discover</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
            One focused recommendation at a time.
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Swipe right to save, left to hide, and up to open the full recipe sheet.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-slate-600 shadow-sm">
          <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          {recipes.length} matches for {profile.name}
        </div>
      </div>

      {activeRecipe ? (
        <div className="relative mx-auto flex w-full max-w-md justify-center pt-4 sm:max-w-lg">
          {recipes.length > 2 ? (
            <div className="absolute inset-x-8 top-8 h-[72vh] rounded-[34px] bg-white/40 blur-[1px]" aria-hidden="true" />
          ) : null}
          {recipes.length > 1 ? (
            <div className="absolute inset-x-5 top-4 h-[74vh] rounded-[34px] bg-white/65" aria-hidden="true" />
          ) : null}

          <RecipeCard
            recipe={activeRecipe}
            selectedFields={profile.cardSettings.selectedFields}
            onSave={onSaveRecipe}
            onHide={onHideRecipe}
            onOpenDetails={onOpenDetails}
          />
        </div>
      ) : (
        <div className="surface-card mx-auto flex w-full max-w-2xl flex-col items-center gap-4 px-6 py-12 text-center">
          <div className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white">
            Discover stack complete
          </div>
          <h3 className="text-2xl font-semibold text-slate-950">No more recipes match this profile right now.</h3>
          <p className="max-w-xl text-sm leading-6 text-slate-500">
            Saved recipes stay out of Discover, and hidden recipes stay hidden for this profile until you reset them.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onResetHiddenRecipes}
              className="rounded-full bg-slate-900 px-5 py-3 font-medium text-white transition hover:bg-slate-800"
            >
              Reset hidden recipes
            </button>
            <div className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm text-slate-500">
              {profile.savedRecipes.length} saved · {profile.hiddenRecipeIds.length} hidden
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default DiscoverTab;
