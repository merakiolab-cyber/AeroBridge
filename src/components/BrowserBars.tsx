import React, { useState, useRef, useEffect } from 'react';
import { BrowserViewMode, SortField, SortOrder } from '../types';
import {
  Filter,
  ChevronDown,
  ArrowUp,
  ArrowDown,
  ZoomIn,
  ZoomOut,
  X,
  CheckSquare,
  FileText,
  LayoutGrid,
  List,
} from 'lucide-react';
import { formatBytes } from '../utils/localFileSystem';

interface BrowserToolbarProps {
  /** Path navigation (desktop, real folders only) */
  pathBar?: React.ReactNode;
  isBrowser: boolean;
  browserViewMode: BrowserViewMode;
  onBrowserViewModeChange?: (mode: BrowserViewMode) => void;
  formatFilter?: string | null;
  onFormatFilterChange?: (format: string | null) => void;
  sortField: SortField;
  onSortFieldChange: (field: SortField) => void;
  sortOrder: SortOrder;
  onSortOrderToggle: () => void;
}

/** Rows above the content: path + media filter + view mode, and sorting below them */
export const BrowserToolbar: React.FC<BrowserToolbarProps> = ({
  pathBar,
  isBrowser,
  browserViewMode,
  onBrowserViewModeChange,
  formatFilter = null,
  onFormatFilterChange,
  sortField,
  onSortFieldChange,
  sortOrder,
  onSortOrderToggle,
}) => {
  const [filterOpen, setFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);

  // Close the filter dropdown on click outside or Esc
  useEffect(() => {
    if (!filterOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) setFilterOpen(false);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFilterOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [filterOpen]);

  const mediaCategories: { id: string | null; label: string; color?: string }[] = [
    { id: null, label: 'Všechna média' },
    { id: 'jpg', label: 'JPG (.jpg, .jpeg)', color: '#10b981' },
    { id: 'png', label: 'PNG (.png)', color: '#06b6d4' },
    { id: 'webp', label: 'WebP (.webp)', color: '#00c49f' },
    { id: 'pptx', label: 'PowerPoint (.pptx)', color: '#d04423' },
    { id: 'adobe-psd', label: 'Photoshop (.psd)', color: '#31a8ff' },
    { id: 'adobe-ai', label: 'Illustrator (.ai)', color: '#ff9a00' },
    { id: 'adobe-indd', label: 'InDesign (.indd)', color: '#ff3366' },
    { id: 'adobe-ae', label: 'After Effects (.aep)', color: '#9999ff' },
    { id: 'adobe-xd', label: 'Adobe XD (.xd)', color: '#ff61f6' },
    { id: 'figma', label: 'Figma Design (.fig)', color: '#a259ff' },
    { id: 'krita', label: 'Krita malba (.kra)', color: '#3daee9' },
    { id: 'vector', label: 'SVG a vektory (.svg)', color: '#f59e0b' },
    { id: 'html', label: 'HTML dokumenty (.html)', color: '#e44d26' },
    { id: 'painter', label: 'Corel Painter (.rif)', color: '#f97316' },
    { id: 'tiff', label: 'TIFF snímky (.tif)', color: '#14b8a6' },
    { id: 'pdf', label: 'PDF dokumenty', color: '#ff2d20' },
    { id: 'blend', label: 'Blender 3D (.blend)', color: '#ea7600' },
    { id: '3d', label: '3D Modely (.obj, .stl, .zpr)', color: '#06b6d4' },
    { id: 'image', label: 'Všechny obrázky a foto', color: '#84cc16' },
    { id: 'video', label: 'Videa a klipy', color: '#8b5cf6' },
  ];

  const activeCategory = mediaCategories.find((c) => c.id === formatFilter) || mediaCategories[0];

  const sortOptions: { id: SortField; label: string }[] = [
    { id: 'name', label: 'Název' },
    { id: 'dateModified', label: 'Datum' },
    { id: 'size', label: 'Velikost' },
    { id: 'extension', label: 'Formát' },
    { id: 'dimensions', label: 'Rozměry' },
  ];

  return (
    <div className="shrink-0 select-none text-xs">
      <div className="flex items-center gap-3 pr-3 py-1 border-b border-white/[0.06] bg-[#16171a] min-h-[44px]">
        <div className="flex-1 min-w-0">{pathBar}</div>

          {/* Media Filter Selector (placed where search bar used to be) */}
          <div className="relative shrink-0" ref={filterRef}>
            <button
              type="button"
              onClick={() => setFilterOpen((o) => !o)}
              className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium transition-all cursor-pointer border select-none ${
                formatFilter !== null
                  ? 'bg-[#e2e4e9] text-[#111215] border-[#e2e4e9] font-semibold shadow-xs'
                  : 'bg-[#222429] hover:bg-[#2a2c33] text-zinc-300 hover:text-white border-white/[0.08]'
              }`}
              title="Filtrovat podle formátu médií"
            >
              {activeCategory.color ? (
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: activeCategory.color }}
                />
              ) : (
                <Filter className={`w-3.5 h-3.5 shrink-0 ${formatFilter !== null ? 'text-[#111215]' : 'text-zinc-400'}`} />
              )}
              <span className="whitespace-nowrap max-w-[140px] truncate">
                {activeCategory.label}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                  filterOpen ? 'rotate-180' : ''
                } ${formatFilter !== null ? 'text-[#111215]' : 'text-zinc-400'}`}
              />
            </button>

            {/* Clear active filter badge */}
            {formatFilter !== null && onFormatFilterChange && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onFormatFilterChange(null);
                }}
                className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#16171a] border border-white/25 text-zinc-300 hover:text-white hover:bg-zinc-700 flex items-center justify-center transition-all cursor-pointer shadow-sm"
                title="Zrušit filtr médií"
              >
                <X className="w-2.5 h-2.5" />
              </button>
            )}

            {/* Dropdown Menu */}
            {filterOpen && (
              <div className="absolute right-0 top-full mt-1.5 w-56 bg-[#18191d] border border-white/10 shadow-2xl py-1 z-50">
                <div className="px-3 py-1.5 text-[10px] uppercase font-semibold text-zinc-500 tracking-wider border-b border-white/[0.06] flex items-center justify-between">
                  <span>Filtrovat podle médií</span>
                  {formatFilter !== null && onFormatFilterChange && (
                    <button
                      type="button"
                      onClick={() => {
                        onFormatFilterChange(null);
                        setFilterOpen(false);
                      }}
                      className="text-[10px] text-[#e2e4e9] hover:underline cursor-pointer lowercase"
                    >
                      vše
                    </button>
                  )}
                </div>
                <div className="max-h-72 overflow-y-auto py-1">
                  {mediaCategories.map((cat) => {
                    const isSelected = formatFilter === cat.id;
                    return (
                      <button
                        key={cat.label}
                        type="button"
                        onClick={() => {
                          onFormatFilterChange?.(cat.id);
                          setFilterOpen(false);
                        }}
                        className={`flex items-center justify-between w-full px-3 py-1.5 text-xs text-left transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-white/[0.1] text-white font-semibold'
                            : 'text-zinc-300 hover:bg-white/[0.05] hover:text-white'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          {cat.color ? (
                            <span
                              className="w-2 h-2 rounded-full shrink-0"
                              style={{ backgroundColor: cat.color }}
                            />
                          ) : (
                            <span className="w-2 h-2 rounded-full border border-zinc-500 shrink-0" />
                          )}
                          <span className="truncate">{cat.label}</span>
                        </div>
                        {isSelected && <span className="w-1.5 h-1.5 bg-[#e2e4e9] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {isBrowser && onBrowserViewModeChange && (
            <div className="flex items-center bg-[#222429] p-0.5 rounded-full border border-white/[0.07] shadow-xs">
              <button
                type="button"
                onClick={() => onBrowserViewModeChange('grid')}
                className={`p-1.5 rounded-full transition-all flex items-center gap-1.5 ${
                  browserViewMode === 'grid'
                    ? 'bg-[#e2e4e9] text-[#111215] font-semibold shadow-xs'
                    : 'text-zinc-400 hover:text-white hover:bg-white/[0.05]'
                }`}
                title="Zobrazení: Mřížka náhledů (Tab / Ctrl+1)"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span className="hidden lg:inline text-[11px] pr-1 font-medium">Mřížka</span>
              </button>
              <button
                type="button"
                onClick={() => onBrowserViewModeChange('table')}
                className={`p-1.5 rounded-full transition-all flex items-center gap-1.5 ${
                  browserViewMode === 'table'
                    ? 'bg-[#e2e4e9] text-[#111215] font-semibold shadow-xs'
                    : 'text-zinc-400 hover:text-white hover:bg-white/[0.05]'
                }`}
                title="Zobrazení: Seznam s metadaty (Tab / Ctrl+2)"
              >
                <List className="w-3.5 h-3.5" />
                <span className="hidden lg:inline text-[11px] pr-1 font-medium">Seznam</span>
              </button>
            </div>
          )}
      </div>

      <div className="px-6 pt-3 bg-[#121316]">
          {/* Sorting Controls */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] text-zinc-400 font-medium mr-1">
              Řadit:
            </span>
            <div className="flex items-center gap-1">
              {sortOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSortFieldChange(opt.id)}
                  className={`px-2 py-0.5 text-[11px] rounded-full transition-all ${
                    sortField === opt.id
                      ? 'bg-[#e2e4e9] text-[#111215] font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Sort Order Toggle Button */}
            <button
              type="button"
              onClick={onSortOrderToggle}
              className="p-1 text-zinc-300 hover:text-white hover:bg-white/10 rounded-full transition-colors ml-1"
              title={`Řadit: ${sortOrder === 'asc' ? 'Vzestupně (A-Z)' : 'Sestupně (Z-A)'}`}
            >
              {sortOrder === 'asc' ? (
                <ArrowUp className="w-3 h-3 text-[#e2e4e9]" />
              ) : (
                <ArrowDown className="w-3 h-3 text-[#e2e4e9]" />
              )}
            </button>
          </div>
      </div>
    </div>
  );
};

interface StatusBarProps {
  isBrowser: boolean;
  selectedCount: number;
  showAllInfo?: boolean;
  onToggleShowAllInfo?: () => void;
  selectedBytes?: number;
  onSelectAll?: () => void;
  onClearSelection?: () => void;
  thumbnailSize: number;
  onThumbnailSizeChange: (size: number) => void;
  fitMode: 'cover' | 'contain';
  onFitModeToggle: () => void;
}

/** Bottom bar: selection actions on the left, thumbnail controls on the right */
export const StatusBar: React.FC<StatusBarProps> = ({
  isBrowser,
  selectedBytes,
  onSelectAll,
  onClearSelection,
  thumbnailSize,
  onThumbnailSizeChange,
  fitMode,
  onFitModeToggle,
  selectedCount,
  showAllInfo = false,
  onToggleShowAllInfo,
}) => {

  const presets = [
    { label: 'S', size: 130 },
    { label: 'M', size: 190 },
    { label: 'L', size: 280 },
    { label: 'XL', size: 400 },
  ];

  return (
    <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 px-4 py-2 bg-[#121316] text-xs select-none">
      <div className="flex items-center gap-2">
          {/* Select all button */}
          {onSelectAll && (
            <button
              type="button"
              onClick={onSelectAll}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs bg-white/[0.04] text-zinc-300 hover:text-white hover:bg-white/[0.1] border border-white/10 transition-colors"
              title="Vybrat vše (Ctrl+A)"
            >
              <CheckSquare className="w-3.5 h-3.5 text-[#e2e4e9]" />
              <span className="hidden sm:inline">Vybrat vše</span>
            </button>
          )}

          {/* Clear selection button */}
          {selectedCount > 0 && onClearSelection && (
            <button
              type="button"
              onClick={onClearSelection}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs bg-white/[0.04] text-zinc-300 hover:text-white hover:bg-white/[0.1] border border-white/10 transition-colors"
              title="Zrušit výběr"
            >
              <X className="w-3.5 h-3.5 text-zinc-400" />
              <span className="hidden sm:inline">Zrušit výběr</span>
            </button>
          )}

          {selectedCount > 0 && (
            <span className="text-[11px] font-mono text-[#e2e4e9] px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 tabular-nums font-medium">
              {selectedCount} vybráno{selectedBytes !== undefined && selectedBytes > 0 ? ` (${formatBytes(selectedBytes)})` : ''}
            </span>
          )}
      </div>

          {/* Thumbnail Size Controls (Grid & List Views) */}
          {isBrowser && (
            <div className="flex items-center gap-2.5 bg-[#222429] px-2.5 py-1 rounded-full border border-white/[0.07]">
              {/* Presets S/M/L/XL */}
              <div className="flex items-center gap-0.5 pr-2 border-r border-white/10">
                {presets.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => onThumbnailSizeChange(p.size)}
                    className={`w-5 h-5 rounded-md text-[10px] font-mono font-medium transition-all ${
                      Math.abs(thumbnailSize - p.size) < 30
                        ? 'bg-[#e2e4e9] text-[#111215] font-semibold'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                    title={`Velikost ${p.label} (${p.size}px)`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              {/* Slider */}
              <div className="flex items-center gap-1.5">
                <ZoomOut
                  className="w-3 h-3 text-zinc-500 cursor-pointer hover:text-white"
                  onClick={() => onThumbnailSizeChange(Math.max(thumbnailSize - 30, 100))}
                />
                <input
                  type="range"
                  min="100"
                  max="460"
                  step="10"
                  value={thumbnailSize}
                  onChange={(e) => onThumbnailSizeChange(parseInt(e.target.value, 10))}
                  className="w-16 accent-[#e2e4e9] cursor-pointer h-1 bg-white/10 rounded-lg"
                  title={`Velikost: ${thumbnailSize}px`}
                />
                <ZoomIn
                  className="w-3 h-3 text-zinc-500 cursor-pointer hover:text-white"
                  onClick={() => onThumbnailSizeChange(Math.min(thumbnailSize + 30, 460))}
                />
                <span className="text-[10px] font-mono text-zinc-400 w-9 text-right tabular-nums">
                  {thumbnailSize}px
                </span>
              </div>

              {/* Fit Mode Toggle */}
              <button
                type="button"
                onClick={onFitModeToggle}
                className={`px-2 py-0.5 rounded-full text-[10px] font-medium transition-all ml-1 border ${
                  fitMode === 'cover'
                    ? 'bg-white/10 text-white border-white/10'
                    : 'bg-[#e2e4e9]/20 text-[#e2e4e9] border-[#e2e4e9]/40 font-semibold'
                }`}
                title="Přepnout oříznutí vs celý náhled"
              >
                {fitMode === 'cover' ? 'Oříznout' : 'Celý'}
              </button>

              {/* Direct Toggle for File Names & Extensions (Ctrl+T) */}
              {onToggleShowAllInfo && (
                <button
                  type="button"
                  onClick={onToggleShowAllInfo}
                  className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-medium transition-all ml-1 border ${
                    showAllInfo
                      ? 'bg-[#e2e4e9] text-[#111215] border-[#e2e4e9] font-semibold shadow-xs'
                      : 'bg-white/5 text-zinc-400 hover:text-white border-white/10 hover:bg-white/10'
                  }`}
                  title="Zobrazit / skrýt jména a přípony souborů pod obrázky (Ctrl+T)"
                >
                  <FileText className="w-3 h-3" />
                  <span>{showAllInfo ? 'Názvy zapnuty' : 'Pouze miniatury'}</span>
                  <span
                    className={`text-[9px] font-mono px-1 py-0.2 rounded ${
                      showAllInfo
                        ? 'bg-black/20 text-[#111215]'
                        : 'bg-white/10 text-zinc-300'
                    }`}
                  >
                    Ctrl+T
                  </span>
                </button>
              )}
            </div>
          )}
    </div>
  );
};
