import { TABS } from '../lib/constants';

const icons = {
  preferences: (
    <path
      d="M12 3.75a2.25 2.25 0 0 1 2.25 2.25v.42a6.77 6.77 0 0 1 1.6.92l.3-.17a2.25 2.25 0 1 1 2.25 3.9l-.3.17c.05.39.08.78.08 1.18s-.03.79-.08 1.18l.3.17a2.25 2.25 0 1 1-2.25 3.9l-.3-.17a6.77 6.77 0 0 1-1.6.92V18a2.25 2.25 0 1 1-4.5 0v-.42a6.77 6.77 0 0 1-1.6-.92l-.3.17a2.25 2.25 0 1 1-2.25-3.9l.3-.17A8.06 8.06 0 0 1 5.67 12c0-.4.03-.79.08-1.18l-.3-.17a2.25 2.25 0 1 1 2.25-3.9l.3.17c.5-.38 1.04-.69 1.6-.92V6A2.25 2.25 0 0 1 12 3.75Zm0 5.25A3 3 0 1 0 12 15a3 3 0 0 0 0-6Z"
      fill="currentColor"
    />
  ),
  discover: (
    <path
      d="M12 3.75c1.65 0 3 1.35 3 3 0 .51-.13 1-.36 1.43l3.66 3.66a2.25 2.25 0 1 1-3.18 3.18l-3.66-3.66a3 3 0 1 1 .54-1.72Z"
      fill="currentColor"
    />
  ),
  library: (
    <path
      d="M5.25 4.5A2.25 2.25 0 0 0 3 6.75v10.5a2.25 2.25 0 0 0 2.25 2.25h13.5A2.25 2.25 0 0 0 21 17.25V6.75A2.25 2.25 0 0 0 18.75 4.5H5.25Zm1.5 3h10.5a.75.75 0 0 1 0 1.5H6.75a.75.75 0 0 1 0-1.5Zm0 3.75h10.5a.75.75 0 0 1 0 1.5H6.75a.75.75 0 0 1 0-1.5Zm0 3.75h6a.75.75 0 0 1 0 1.5h-6a.75.75 0 0 1 0-1.5Z"
      fill="currentColor"
    />
  ),
};

function BottomNav({ activeTab, onChange }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-4 pb-4">
      <div className="mx-auto max-w-md sm:max-w-xl">
        <nav className="surface-card flex items-center justify-between px-2 py-2">
          {TABS.map((tab) => {
            const isActive = tab.id === activeTab;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChange(tab.id)}
                className={`flex min-w-0 flex-1 flex-col items-center gap-1 rounded-[20px] px-3 py-3 text-sm font-medium transition ${
                  isActive ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/10' : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                <span className="flex h-5 w-5 items-center justify-center">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                    {icons[tab.id]}
                  </svg>
                </span>
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

export default BottomNav;
