import React from 'react';
import { WorkspaceView, BrowserViewMode } from '../types';
import { Search, X, LayoutGrid, List, Columns2 } from 'lucide-react';
import { LogoMark } from './LogoMark';
import { AppMenu, AppMenuProps } from './AppMenu';

interface TopBarProps extends AppMenuProps {
  currentView: WorkspaceView;
  onViewChange: (view: WorkspaceView) => void;
  browserViewMode?: BrowserViewMode;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentView,
  onViewChange,
  browserViewMode = 'grid',
  searchQuery,
  onSearchChange,
  ...menuProps
}) => {
  return (
    <header className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 px-6 py-2.5 bg-[#16171a] border-b border-white/[0.06] shrink-0 select-none">
        {/* Left: Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/"
            className="text-base font-semibold tracking-wider text-white whitespace-nowrap flex items-center gap-2 uppercase"
          >
            <LogoMark className="w-7 h-[25px] text-[#e2e4e9]" />
            <span className="tracking-widest">AeroBridge</span>
            <span className="text-[10px] text-zinc-400 font-mono tracking-normal normal-case px-1.5 py-0.5 rounded bg-white/[0.06] border border-white/10">v3.27.30</span>
          </a>
        </div>

        {/* Center: Workspace View Selector */}
        <nav className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onViewChange('browser')}
            className={`px-4 py-1.5 text-sm font-medium rounded-full transition-all whitespace-nowrap flex items-center gap-1.5 ${
              currentView === 'browser' || currentView === 'essentials' || currentView === 'table'
                ? 'bg-[#e2e4e9] text-[#111215] font-semibold shadow-xs'
                : 'text-zinc-400 hover:text-white'
            }`}
            title="Prohlížeč médií (Mřížka / Seznam)"
          >
            {browserViewMode === 'table' ? (
              <List className="w-4 h-4" />
            ) : (
              <LayoutGrid className="w-4 h-4" />
            )}
            <span>Prohlížeč</span>
          </button>
          <button
            type="button"
            onClick={() => onViewChange('filmstrip')}
            className={`px-4 py-1.5 text-sm font-medium rounded-full transition-all whitespace-nowrap ${
              currentView === 'filmstrip'
                ? 'bg-[#e2e4e9] text-[#111215] font-semibold shadow-xs'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            Filmstrip
          </button>
          <button
            type="button"
            onClick={() => onViewChange('compare')}
            className={`px-4 py-1.5 text-sm font-medium rounded-full transition-all whitespace-nowrap ${
              currentView === 'compare'
                ? 'bg-[#e2e4e9] text-[#111215] font-semibold shadow-xs'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            Porovnat
          </button>
          <button
            type="button"
            onClick={() => onViewChange('commander')}
            className={`px-4 py-1.5 text-sm font-medium rounded-full transition-all whitespace-nowrap flex items-center gap-1.5 ${
              currentView === 'commander'
                ? 'bg-[#e2e4e9] text-[#111215] font-semibold shadow-xs'
                : 'text-zinc-400 hover:text-white'
            }`}
            title="Dvoupanelový správce souborů (a la Total Commander)"
          >
            <Columns2 className="w-4 h-4" />
            <span>Commender</span>
          </button>
        </nav>

      {/* Right: search (hidden in Commander) and the menu */}
      <div className="flex items-center justify-end gap-2 min-w-0">
        {currentView !== 'commander' && (
          <div className="relative w-full max-w-md">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Hledat soubor, formát, software..."
              className="w-full bg-[#222429] border border-white/[0.07] rounded-none pl-8 pr-8 py-2 text-xs text-white placeholder-zinc-500 focus:outline-hidden focus:border-[#e2e4e9]/80 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white cursor-pointer"
                title="Vymazat hledání"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        )}

        <AppMenu {...menuProps} />
      </div>
    </header>
  );
};
