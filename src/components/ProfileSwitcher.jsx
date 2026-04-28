import { useState } from 'react';

function ProfileSwitcher({
  profiles,
  activeProfileId,
  onSwitchProfile,
  onCreateProfile,
  savedCount,
  hiddenCount,
  favoriteCount,
}) {
  const [draftName, setDraftName] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!draftName.trim()) {
      return;
    }

    onCreateProfile(draftName.trim());
    setDraftName('');
  };

  return (
    <div className="surface-card px-5 py-5">
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">Profiles</p>
            <h2 className="mt-2 text-xl font-semibold text-slate-950">Switch who you are planning for.</h2>
          </div>

          <div className="rounded-[20px] bg-slate-50 px-4 py-3 text-right text-sm text-slate-500">
            <p>{savedCount} saved</p>
            <p>{favoriteCount} favorites</p>
            <p>{hiddenCount} hidden</p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
            Active profile
            <select
              value={activeProfileId}
              onChange={(event) => onSwitchProfile(event.target.value)}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-slate-400"
            >
              {profiles.map((profile) => (
                <option key={profile.id} value={profile.id}>
                  {profile.name}
                </option>
              ))}
            </select>
          </label>

          <form onSubmit={handleSubmit} className="grid gap-2 sm:min-w-[240px]">
            <label className="text-sm font-medium text-slate-700">Create profile</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={draftName}
                onChange={(event) => setDraftName(event.target.value)}
                placeholder="Ex: Weekend"
                className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-400"
              />
              <button
                type="submit"
                className="rounded-2xl bg-slate-900 px-4 py-3 font-medium text-white transition hover:bg-slate-800"
              >
                Add
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ProfileSwitcher;
