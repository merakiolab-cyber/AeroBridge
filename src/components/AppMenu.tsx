import React, { useState, useRef, useEffect } from 'react';
import { FolderOpen, Edit3, Download, MoreHorizontal, Info, Tag, Settings, FolderSync } from 'lucide-react';

export interface AppMenuProps {
  selectedCount: number;
  onOpenFolder: () => void;
  onBatchRename: () => void;
  onBatchExport: () => void;
  onBatchIptc?: () => void;
  showAllInfo?: boolean;
  onToggleShowAllInfo?: () => void;
  onOpenSettings?: () => void;
  onPurgeFolderCache?: () => void;
}

export const AppMenu: React.FC<AppMenuProps> = ({
  selectedCount,
  onOpenFolder,
  onBatchRename,
  onBatchExport,
  onBatchIptc,
  showAllInfo = false,
  onToggleShowAllInfo,
  onOpenSettings,
  onPurgeFolderCache,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close dropdown menu on click outside or Esc
  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className={`p-1.5 rounded-full transition-all border ${
                menuOpen
                  ? 'bg-[#e2e4e9] text-[#111215] border-[#e2e4e9]'
                  : 'bg-white/[0.04] text-zinc-300 hover:text-white hover:bg-white/[0.1] border-white/10'
              }`}
              title="Menu: soubory, výběr, zobrazení, nastavení (Ctrl+,)"
              aria-expanded={menuOpen}
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>

            {/* Bauhaus Dropdown Menu */}
            {menuOpen && (
              <div className={`absolute w-64 right-0 top-full mt-2 bg-[#222429] border border-white/15 shadow-2xl z-50 py-1.5 backdrop-blur-md`}>
                <div className="px-3 py-1.5 text-[10px] uppercase font-mono tracking-wider text-zinc-400 border-b border-white/[0.08]">
                  Menu
                </div>
              <div className="px-3 pt-2 pb-1 text-[10px] uppercase font-mono tracking-wider text-zinc-500">Soubory</div>

              {/* 1. Otevřít složku */}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenFolder();
                }}
                className="flex items-center gap-2.5 w-full px-3 py-2 text-xs text-left text-white hover:bg-white/[0.08] transition-colors"
              >
                <FolderOpen className="w-3.5 h-3.5 text-[#e2e4e9]" />
                <div className="flex flex-col">
                  <span className="font-medium">Otevřít složku...</span>
                  <span className="text-[10px] text-zinc-400">Načíst z disku počítače</span>
                </div>
              </button>

              <div className="px-3 pt-2 pb-1 text-[10px] uppercase font-mono tracking-wider text-zinc-500">Výběr</div>
              {/* 2. Přejmenovat */}
              <button
                type="button"
                disabled={selectedCount === 0}
                onClick={() => {
                  setMenuOpen(false);
                  onBatchRename();
                }}
                className={`flex items-center gap-2.5 w-full px-3 py-2 text-xs text-left transition-colors ${
                  selectedCount > 0
                    ? 'text-white hover:bg-white/[0.08] cursor-pointer'
                    : 'text-zinc-500 cursor-not-allowed opacity-50'
                }`}
              >
                <Edit3 className="w-3.5 h-3.5 text-amber-300" />
                <div className="flex flex-col">
                  <span className="font-medium">
                    Přejmenovat {selectedCount > 0 ? `(${selectedCount})` : ''}
                  </span>
                  <span className="text-[10px] text-zinc-400">
                    {selectedCount > 0 ? 'Dávkové přejmenování výběru' : 'Nejprve vyberte soubory'}
                  </span>
                </div>
              </button>

              {/* 3. Exportovat ZIP */}
              <button
                type="button"
                disabled={selectedCount === 0}
                onClick={() => {
                  setMenuOpen(false);
                  onBatchExport();
                }}
                className={`flex items-center gap-2.5 w-full px-3 py-2 text-xs text-left transition-colors ${
                  selectedCount > 0
                    ? 'text-white hover:bg-white/[0.08] cursor-pointer'
                    : 'text-zinc-500 cursor-not-allowed opacity-50'
                }`}
              >
                <Download className="w-3.5 h-3.5 text-[#e2e4e9]" />
                <div className="flex flex-col">
                  <span className="font-medium">
                    Exportovat ZIP {selectedCount > 0 ? `(${selectedCount})` : ''}
                  </span>
                  <span className="text-[10px] text-zinc-400">
                    {selectedCount > 0 ? 'Stáhnout archiv vybraných souborů' : 'Nejprve vyberte soubory'}
                  </span>
                </div>
              </button>

              {/* 4. Dávková úprava IPTC */}
              {onBatchIptc && (
                <button
                  type="button"
                  disabled={selectedCount === 0}
                  onClick={() => {
                    setMenuOpen(false);
                    onBatchIptc();
                  }}
                  className={`flex items-center gap-2.5 w-full px-3 py-2 text-xs text-left transition-colors ${
                    selectedCount > 0
                      ? 'text-white hover:bg-white/[0.08] cursor-pointer'
                      : 'text-zinc-500 cursor-not-allowed opacity-50'
                  }`}
                >
                  <Tag className="w-3.5 h-3.5 text-emerald-300" />
                  <div className="flex flex-col">
                    <span className="font-medium">
                      Upravit IPTC metadata {selectedCount > 0 ? `(${selectedCount})` : ''}
                    </span>
                    <span className="text-[10px] text-zinc-400">
                      {selectedCount > 0
                        ? 'Popisky, autor, copyright, klíčová slova'
                        : 'Nejprve vyberte soubory'}
                    </span>
                  </div>
                </button>
              )}

              <div className="my-1 border-t border-white/[0.08]" />
              <div className="px-3 pt-2 pb-1 text-[10px] uppercase font-mono tracking-wider text-zinc-500">Zobrazení</div>

              {/* 4. Toggle file info */}
              {onToggleShowAllInfo && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onToggleShowAllInfo();
                  }}
                  className="flex items-center justify-between w-full px-3 py-2 text-xs text-left text-white hover:bg-white/[0.08] transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <Info className="w-3.5 h-3.5 text-[#e2e4e9]" />
                    <div className="flex flex-col">
                      <span className="font-medium">Názvy a přípony pod obrázky</span>
                      <span className="text-[10px] text-zinc-400">
                        {showAllInfo ? 'Skrýt podrobnosti (pouze miniatury)' : 'Zobrazit trvale pod obrázky'}
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-400 bg-white/[0.06] px-1.5 py-0.5 rounded">
                    Ctrl+T
                  </span>
                </button>
              )}

              <div className="my-1 border-t border-white/[0.08]" />
              <div className="px-3 pt-2 pb-1 text-[10px] uppercase font-mono tracking-wider text-zinc-500">Aplikace</div>

              {/* 5. Purge Folder Cache (Adobe Bridge style) */}
              {onPurgeFolderCache && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onPurgeFolderCache();
                  }}
                  className="flex items-center justify-between w-full px-3 py-2 text-xs text-left text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <FolderSync className="w-3.5 h-3.5 text-sky-400" />
                    <div className="flex flex-col">
                      <span className="font-medium">Vymazat mezipaměť složky</span>
                      <span className="text-[10px] text-zinc-400">
                        Znovunačíst miniatury z disku
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-400 bg-white/[0.06] px-1.5 py-0.5 rounded">
                    Ctrl+F5
                  </span>
                </button>
              )}

              {/* 6. Settings and Cache Dialog */}
              {onOpenSettings && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenSettings();
                  }}
                  className="flex items-center justify-between w-full px-3 py-2 text-xs text-left text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <Settings className="w-3.5 h-3.5 text-amber-300" />
                    <div className="flex flex-col">
                      <span className="font-medium">Nastavení a mezipaměť...</span>
                      <span className="text-[10px] text-zinc-400">
                        Statistiky RAM, uvolnění cache
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-400 bg-white/[0.06] px-1.5 py-0.5 rounded">
                    Ctrl+,
                  </span>
                </button>
              )}
            </div>
          )}
        </div>
  );
};
