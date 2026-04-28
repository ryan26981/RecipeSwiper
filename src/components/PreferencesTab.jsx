import AdvancedSettings from './AdvancedSettings';
import ProfileSwitcher from './ProfileSwitcher';
import {
  CLEANUP_LEVEL_OPTIONS,
  COMPLEXITY_OPTIONS,
  COOK_TIME_OPTIONS,
  CUISINE_OPTIONS,
  DIET_RESTRICTION_OPTIONS,
  EQUIPMENT_OPTIONS,
  HEALTH_GOALS,
  MAX_OPTIONAL_CARD_FIELDS,
  MEAL_TYPE_OPTIONS,
  PRICE_OPTIONS,
  SPICE_TOLERANCE_OPTIONS,
} from '../lib/constants';

function SectionCard({ eyebrow, title, description, children }) {
  return (
    <div className="surface-card px-5 py-5">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">{eyebrow}</p>
      <div className="mt-2 flex flex-col gap-1">
        <h3 className="text-xl font-semibold text-slate-950">{title}</h3>
        {description ? <p className="text-sm leading-6 text-slate-500">{description}</p> : null}
      </div>
      <div className="mt-5">{children}</div>
    </div>
  );
}

function MultiSelectGroup({ options, selectedValues, onToggle }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const isSelected = selectedValues.includes(option);

        return (
          <button
            key={option}
            type="button"
            onClick={() => onToggle(option)}
            className={`pill-button ${isSelected ? 'pill-button-active' : ''}`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

function SingleSelectGroup({ options, selectedValue, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const isSelected = selectedValue === option;

        return (
          <button
            key={option}
            type="button"
            onClick={() => onSelect(isSelected ? '' : option)}
            className={`pill-button ${isSelected ? 'pill-button-active' : ''}`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

function Field({ label, children, hint }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-3">
        <label className="text-sm font-semibold text-slate-800">{label}</label>
        {hint ? <span className="text-xs text-slate-400">{hint}</span> : null}
      </div>
      {children}
    </div>
  );
}

function PreferencesTab({
  profile,
  profiles,
  onSwitchProfile,
  onCreateProfile,
  onUpdatePreferences,
  onUpdateCardSettings,
}) {
  const { preferences, cardSettings } = profile;

  const updateListField = (fieldName, value) => {
    onUpdatePreferences((currentPreferences) => {
      const nextValues = currentPreferences[fieldName].includes(value)
        ? currentPreferences[fieldName].filter((item) => item !== value)
        : [...currentPreferences[fieldName], value];

      return {
        ...currentPreferences,
        [fieldName]: nextValues,
      };
    });
  };

  const updateSingleField = (fieldName, value) => {
    onUpdatePreferences((currentPreferences) => ({
      ...currentPreferences,
      [fieldName]: value,
    }));
  };

  const updateTextField = (fieldName, value) => {
    onUpdatePreferences((currentPreferences) => ({
      ...currentPreferences,
      [fieldName]: value,
    }));
  };

  const handleToggleCardField = (fieldId) => {
    onUpdateCardSettings((currentCardSettings) => {
      const isSelected = currentCardSettings.selectedFields.includes(fieldId);
      const nextSelectedFields = isSelected
        ? currentCardSettings.selectedFields.filter((field) => field !== fieldId)
        : [...currentCardSettings.selectedFields, fieldId].slice(0, MAX_OPTIONAL_CARD_FIELDS);

      return {
        ...currentCardSettings,
        selectedFields: nextSelectedFields,
      };
    });
  };

  return (
    <section className="mx-auto grid max-w-5xl gap-4">
      <ProfileSwitcher
        profiles={profiles}
        activeProfileId={profile.id}
        onSwitchProfile={onSwitchProfile}
        onCreateProfile={onCreateProfile}
        savedCount={profile.savedRecipes.length}
        hiddenCount={profile.hiddenRecipeIds.length}
        favoriteCount={profile.favoriteRecipeIds.length}
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <SectionCard
          eyebrow="Recommendation profile"
          title="Guide what shows up in Discover."
          description="These settings shape both filtering and the order of the recipes you see."
        >
          <div className="grid gap-5">
            <Field label="Health goal">
              <SingleSelectGroup
                options={HEALTH_GOALS}
                selectedValue={preferences.healthGoal}
                onSelect={(value) => updateSingleField('healthGoal', value)}
              />
            </Field>

            <Field
              label="Calories"
              hint={preferences.maxCalories >= 1200 ? 'No practical limit' : `Up to ${preferences.maxCalories} cal`}
            >
              <input
                type="range"
                min="300"
                max="1200"
                step="50"
                value={preferences.maxCalories}
                onChange={(event) => updateSingleField('maxCalories', Number(event.target.value))}
                className="w-full accent-slate-900"
              />
            </Field>

            <Field label="Cook time">
              <SingleSelectGroup
                options={COOK_TIME_OPTIONS}
                selectedValue={preferences.cookTime}
                onSelect={(value) => updateSingleField('cookTime', value)}
              />
            </Field>

            <Field label="Spice tolerance">
              <SingleSelectGroup
                options={SPICE_TOLERANCE_OPTIONS}
                selectedValue={preferences.spiceTolerance}
                onSelect={(value) => updateSingleField('spiceTolerance', value)}
              />
            </Field>
          </div>
        </SectionCard>

        <SectionCard
          eyebrow="Taste preferences"
          title="Keep the feed aligned with what you actually like."
          description="Disliked ingredients remove recipes. Favorite ingredients help good matches float higher."
        >
          <div className="grid gap-5">
            <Field label="Cuisine">
              <MultiSelectGroup
                options={CUISINE_OPTIONS}
                selectedValues={preferences.cuisines}
                onToggle={(value) => updateListField('cuisines', value)}
              />
            </Field>

            <Field label="Meal type">
              <MultiSelectGroup
                options={MEAL_TYPE_OPTIONS}
                selectedValues={preferences.mealTypes}
                onToggle={(value) => updateListField('mealTypes', value)}
              />
            </Field>

            <Field label="Favorite ingredients" hint="Comma separated">
              <input
                type="text"
                value={preferences.favoriteIngredients}
                onChange={(event) => updateTextField('favoriteIngredients', event.target.value)}
                placeholder="chicken, avocado, basil"
                className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-slate-400"
              />
            </Field>

            <Field label="Disliked ingredients" hint="Comma separated">
              <input
                type="text"
                value={preferences.dislikedIngredients}
                onChange={(event) => updateTextField('dislikedIngredients', event.target.value)}
                placeholder="mushrooms, olives"
                className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-slate-400"
              />
            </Field>
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <SectionCard
          eyebrow="Practical filters"
          title="Match the effort, cost, and cleanup you want."
          description="These are straight filters, so if nothing shows up, this section is the first place to loosen."
        >
          <div className="grid gap-5">
            <Field label="Complexity">
              <MultiSelectGroup
                options={COMPLEXITY_OPTIONS}
                selectedValues={preferences.complexity}
                onToggle={(value) => updateListField('complexity', value)}
              />
            </Field>

            <Field label="Price">
              <MultiSelectGroup
                options={PRICE_OPTIONS}
                selectedValues={preferences.price}
                onToggle={(value) => updateListField('price', value)}
              />
            </Field>

            <Field label="Cleanup level">
              <MultiSelectGroup
                options={CLEANUP_LEVEL_OPTIONS}
                selectedValues={preferences.cleanupLevels}
                onToggle={(value) => updateListField('cleanupLevels', value)}
              />
            </Field>

            <Field label="Equipment">
              <MultiSelectGroup
                options={EQUIPMENT_OPTIONS}
                selectedValues={preferences.equipment}
                onToggle={(value) => updateListField('equipment', value)}
              />
            </Field>
          </div>
        </SectionCard>

        <SectionCard
          eyebrow="Diet filters"
          title="Keep dietary needs visible and explicit."
          description="Recipes must satisfy every selected diet restriction."
        >
          <div className="grid gap-5">
            <Field label="Diet restrictions">
              <MultiSelectGroup
                options={DIET_RESTRICTION_OPTIONS}
                selectedValues={preferences.dietRestrictions}
                onToggle={(value) => updateListField('dietRestrictions', value)}
              />
            </Field>
          </div>
        </SectionCard>
      </div>

      <AdvancedSettings
        selectedFields={cardSettings.selectedFields}
        onToggleField={handleToggleCardField}
      />
    </section>
  );
}

export default PreferencesTab;
