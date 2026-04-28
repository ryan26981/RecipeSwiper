import { useEffect, useState } from 'react';

const tabs = [
  { id: 'nutrition', label: 'Nutrition' },
  { id: 'ingredients', label: 'Ingredients' },
  { id: 'recipe', label: 'Recipe' },
];

const nutritionFields = [
  { key: 'calories', label: 'Calories', formatter: (recipe) => `${recipe.calories} cal` },
  { key: 'protein', label: 'Protein', formatter: (recipe) => `${recipe.protein} g` },
  { key: 'carbs', label: 'Carbs', formatter: (recipe) => `${recipe.carbs} g` },
  { key: 'fat', label: 'Fat', formatter: (recipe) => `${recipe.fat} g` },
  { key: 'servingSize', label: 'Serving size', formatter: (recipe) => recipe.servingSize },
  { key: 'healthScore', label: 'Health score', formatter: (recipe) => `${recipe.healthScore}/100` },
  { key: 'priceLevel', label: 'Price level', formatter: (recipe) => recipe.priceLevel },
  { key: 'cleanupLevel', label: 'Cleanup level', formatter: (recipe) => recipe.cleanupLevel },
  { key: 'complexity', label: 'Complexity', formatter: (recipe) => recipe.complexity },
  { key: 'timeMinutes', label: 'Time to cook', formatter: (recipe) => `${recipe.timeMinutes} min` },
];

function RecipeDetailSheet({ recipe, isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('nutrition');

  useEffect(() => {
    if (recipe) {
      setActiveTab('nutrition');
    }
  }, [recipe]);

  useEffect(() => {
    // Lock the page scroll while the sheet is open so the interaction feels like a native mobile panel.
    document.body.style.overflow = isOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!recipe) {
    return null;
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex items-end justify-center bg-slate-950/40 p-2 transition ${
        isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      onClick={onClose}
    >
      <div
        className={`flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-[32px] bg-[#FFFDF9] shadow-premium transition duration-300 ${
          isOpen ? 'translate-y-0' : 'translate-y-full'
        }`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="px-5 pt-4">
          <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-slate-200" />

          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">Recipe details</p>
              <h3 className="mt-2 text-2xl font-semibold text-slate-950">{recipe.name}</h3>
              <p className="mt-1 text-sm text-slate-500">
                {recipe.timeMinutes} min · {recipe.cuisine} · {recipe.mealType}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-slate-300"
            >
              Close
            </button>
          </div>

          <div className="mt-5 flex gap-2 overflow-x-auto pb-4 subtle-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  activeTab === tab.id
                    ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/10'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-y-auto px-5 pb-6 pt-2 subtle-scrollbar">
          {activeTab === 'nutrition' ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {nutritionFields.map((field) => (
                <div key={field.key} className="rounded-[24px] border border-slate-200 bg-white px-4 py-4">
                  <p className="text-sm text-slate-500">{field.label}</p>
                  <p className="mt-2 text-lg font-semibold text-slate-950">{field.formatter(recipe)}</p>
                </div>
              ))}
            </div>
          ) : null}

          {activeTab === 'ingredients' ? (
            <div className="space-y-3">
              <div className="rounded-[24px] border border-slate-200 bg-white px-5 py-4">
                <p className="text-sm font-medium text-slate-500">Serving size</p>
                <p className="mt-1 text-lg font-semibold text-slate-950">{recipe.servingSize}</p>
              </div>

              <div className="rounded-[24px] border border-slate-200 bg-white px-5 py-4">
                <ul className="space-y-3">
                  {recipe.ingredients.map((ingredient) => (
                    <li key={ingredient} className="flex items-start gap-3 text-slate-700">
                      <span className="mt-2 inline-flex h-2.5 w-2.5 rounded-full bg-slate-900" />
                      <span>{ingredient}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null}

          {activeTab === 'recipe' ? (
            <div className="space-y-4">
              <div className="rounded-[24px] border border-slate-200 bg-white px-5 py-4">
                <div className="space-y-4">
                  {recipe.instructions.map((step, index) => (
                    <div key={step} className="flex gap-4">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white">
                        {index + 1}
                      </span>
                      <p className="pt-1 leading-7 text-slate-700">{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[24px] border border-slate-200 bg-white px-5 py-4">
                <p className="text-sm font-medium text-slate-500">Source</p>
                <p className="mt-1 text-lg font-semibold text-slate-950">{recipe.sourceName}</p>
                {recipe.sourceUrl ? (
                  <a
                    href={recipe.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex text-sm font-medium text-slate-900 underline decoration-slate-300 underline-offset-4"
                  >
                    Open source link
                  </a>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default RecipeDetailSheet;
