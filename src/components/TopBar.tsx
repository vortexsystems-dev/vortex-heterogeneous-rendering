import React from 'react';
import { Download, Check } from 'lucide-react';

export type AppView = 'monograph' | 'simulator' | 'architecture' | 'hardware' | 'github';

interface TopBarProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  onExportReadme: () => void;
  exportSuccess: boolean;
}

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'monograph', label: 'Monograph' },
  { id: 'simulator', label: 'Simulator' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'hardware', label: 'Hardware' },
  { id: 'github', label: 'GitHub & Seals' },
];

export const TopBar: React.FC<TopBarProps> = ({
  activeView,
  onSelectView,
  onExportReadme,
  exportSuccess,
}) => {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-8 px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onSelectView('monograph')}
          className="whitespace-nowrap shrink-0 text-left text-lg font-semibold tracking-tight text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          VORTEX MESH
        </button>

        <nav aria-label="Primary sections" className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectView(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 py-1.5 text-sm font-medium transition-colors border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 ${
                  isActive
                    ? 'border-blue-700 text-slate-950'
                    : 'border-transparent text-slate-600 hover:text-slate-950 hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onExportReadme}
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-md bg-blue-700 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            {exportSuccess ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Downloaded README</span>
              </>
            ) : (
              <>
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Export README.md</span>
              </>
            )}
          </button>
        </div>
      </div>

      <nav
        aria-label="Mobile sections"
        className="flex md:hidden items-center justify-between gap-2 overflow-x-auto border-t border-slate-100 px-3 py-1.5"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectView(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`whitespace-nowrap shrink-0 py-1 text-[11px] font-medium border-b-2 ${
                isActive
                  ? 'border-blue-700 text-slate-950'
                  : 'border-transparent text-slate-600'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
