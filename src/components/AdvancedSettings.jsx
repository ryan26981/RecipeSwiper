import {
  CARD_STAT_OPTIONS,
  MAX_OPTIONAL_CARD_FIELDS,
  MAX_TOTAL_CARD_FIELDS,
} from '../lib/constants';

function AdvancedSettings({ selectedFields, onToggleField }) {
  const totalUsed = 2 + selectedFields.length;

  return (
    <div className="surface-card px-5 py-5">
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">Advanced settings</p>
            <h3 className="mt-2 text-xl font-semibold text-slate-950">Control what the card shows.</h3>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              Meal name and cook time stay pinned. You can choose up to {MAX_OPTIONAL_CARD_FIELDS} optional stats.
            </p>
          </div>

          <div className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white">
            {totalUsed}/{MAX_TOTAL_CARD_FIELDS} card fields used
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CARD_STAT_OPTIONS.map((field) => {
            const isSelected = selectedFields.includes(field.id);
            const isDisabled = !isSelected && selectedFields.length >= MAX_OPTIONAL_CARD_FIELDS;

            return (
              <button
                key={field.id}
                type="button"
                disabled={isDisabled}
                onClick={() => onToggleField(field.id)}
                className={`flex items-center justify-between rounded-[22px] border px-4 py-4 text-left transition ${
                  isSelected
                    ? 'border-slate-900 bg-slate-900 text-white shadow-lg shadow-slate-900/10'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                } ${isDisabled ? 'cursor-not-allowed opacity-40' : ''}`}
              >
                <span className="font-medium">{field.label}</span>
                <span
                  className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                    isSelected ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {isSelected ? '✓' : '+'}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default AdvancedSettings;
