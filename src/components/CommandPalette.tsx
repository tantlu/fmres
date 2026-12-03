import { useState, useEffect, useRef, useCallback } from 'react';
import { Search, X, ArrowRight, Heart, Eye, Folder } from 'lucide-react';
import { type ResourceItem, type GameVersion } from '../types';
import { getProviderName, sanitizeGameVersion } from '../utils';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  items: ResourceItem[];
  onSelectItem: (item: ResourceItem) => void;
  onSelectCategory?: (category: string) => void;
  onSelectVersion?: (version: GameVersion) => void;
}

export default function CommandPalette({
  isOpen,
  onClose,
  items,
  onSelectItem,
  onSelectCategory,
  onSelectVersion,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleClose = useCallback(() => {
    setQuery('');
    setSelectedIndex(0);
    onClose();
  }, [onClose]);

  // Global Ctrl+K / Cmd+K listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) {
          handleClose();
        }
      }
      if (isOpen && e.key === 'Escape') {
        e.preventDefault();
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleClose]);

  // Filter items based on query
  const filteredItems = items.filter(item => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      item.author.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      (item.version && item.version.toLowerCase().includes(q)) ||
      (item.tags && item.tags.some(t => t.toLowerCase().includes(q)))
    );
  }).slice(0, 10);

  // Keyboard navigation
  const handleKeyNavigation = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev < filteredItems.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev > 0 ? prev - 1 : filteredItems.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        onSelectItem(filteredItems[selectedIndex]);
        onClose();
      }
    }
  };

  // Scroll active item into view
  useEffect(() => {
    if (listRef.current) {
      const activeEl = listRef.current.children[selectedIndex] as HTMLElement;
      if (activeEl) {
        activeEl.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [selectedIndex]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[100] bg-slate-900/50 flex items-start justify-center p-3 sm:p-6 md:pt-20 animate-fade-in"
      onClick={handleClose}
    >
      <div 
        className="bg-[#FAFBFC] border border-slate-200 rounded-xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh]"
        onClick={e => e.stopPropagation()}
        onKeyDown={handleKeyNavigation}
      >
        {/* Search Input Bar */}
        <div className="relative border-b border-slate-200 p-4 bg-[#F1F4F8]">
          <div className="flex items-center gap-3">
            <Search size={18} className="text-[#2563EB] shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={e => { setQuery(e.target.value); setSelectedIndex(0); }}
              placeholder="Tìm Việt Hóa, tactic, facepack, database, tác giả..."
              className="w-full bg-transparent text-[#0F172A] placeholder:text-slate-400 text-sm md:text-base outline-none font-medium"
            />
            {query && (
              <button 
                type="button" 
                onClick={() => setQuery('')}
                className="text-slate-500 hover:text-[#0F172A] p-1"
              >
                <X size={16} />
              </button>
            )}
            <kbd className="hidden sm:inline-flex items-center text-[10px] font-mono bg-white text-slate-500 border border-slate-200 px-2 py-0.5 rounded">
              ESC
            </kbd>
          </div>

          {/* Quick Version & Category Jump */}
          <div className="flex items-center gap-1.5 mt-3 pt-2.5 border-t border-slate-200 overflow-x-auto scrollbar-hide text-xs">
            <span className="text-slate-500 text-[11px] font-medium mr-1 shrink-0">Lọc nhanh:</span>
            {(['FM27', 'FM26', 'FM24', 'FM23'] as GameVersion[]).map(ver => (
              <button
                key={ver}
                type="button"
                onClick={() => {
                  if (onSelectVersion) onSelectVersion(ver);
                  onClose();
                }}
                className="px-2.5 py-0.5 rounded-md font-mono font-semibold text-[11px] bg-white text-[#2563EB] border border-slate-200 hover:border-[#2563EB]/50 transition-colors shrink-0"
              >
                {ver}
              </button>
            ))}
            {['Việt hóa', 'Tactics', 'Face', 'Logo', 'Guide', 'Database cầu thủ', 'Bài viết'].map(cat => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  if (onSelectCategory) onSelectCategory(cat);
                  onClose();
                }}
                className="px-2.5 py-0.5 rounded-md font-medium text-[11px] bg-white text-slate-600 hover:text-[#0F172A] border border-slate-200 transition-colors shrink-0"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results List */}
        <div ref={listRef} className="overflow-y-auto p-2 divide-y divide-slate-200/80 flex-1">
          {filteredItems.length === 0 ? (
            <div className="py-12 text-center text-slate-500">
              <Folder size={32} className="mx-auto mb-2 text-slate-400" />
              <p className="text-sm font-semibold text-[#0F172A]">Không tìm thấy kết quả nào cho &ldquo;{query}&rdquo;</p>
              <p className="text-xs mt-1 text-slate-500">Thử tìm theo từ khóa như: Việt hóa, Tactic, Facepack, Logo, Kits...</p>
            </div>
          ) : (
            filteredItems.map((item, index) => {
              const isSelected = index === selectedIndex;
              const displayVersion = sanitizeGameVersion(item.version);
              const provider = getProviderName(item.downloadLink);

              return (
                <div
                  key={item.id || item.title}
                  onClick={() => { onSelectItem(item); onClose(); }}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`flex items-center justify-between gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                    isSelected 
                      ? 'bg-[#EFF6FF] border border-[#2563EB]/35' 
                      : 'hover:bg-slate-100/70 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="w-11 h-11 rounded-lg bg-[#E8EEF5] overflow-hidden shrink-0 border border-slate-200">
                      <img 
                        src={item.image} 
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                      />
                    </div>

                    <div className="overflow-hidden">
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mb-0.5">
                        <span className="font-bold text-[#2563EB] uppercase tracking-wider">{item.category}</span>
                        {displayVersion && (
                          <>
                            <span aria-hidden="true" className="text-slate-300">·</span>
                            <span className="font-mono text-[#0F172A] font-medium">{displayVersion}</span>
                          </>
                        )}
                        <span className="hidden sm:inline text-slate-500">
                          · {item.author}
                        </span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-display font-bold uppercase tracking-wide text-[#0F172A] truncate">
                        {item.title}
                      </h4>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="hidden sm:flex items-center gap-2.5 text-[11px] font-mono tabular-nums text-slate-500">
                      <span className="flex items-center gap-1"><Eye size={12} /> {item.views}</span>
                      <span className="flex items-center gap-1"><Heart size={12} /> {item.likes}</span>
                    </div>

                    <span className="text-[11px] text-slate-500 hidden md:inline">
                      {provider}
                    </span>

                    <button 
                      type="button"
                      className={`p-1.5 rounded-md transition-colors ${isSelected ? 'bg-[#2563EB] text-white' : 'bg-[#F1F4F8] text-slate-500'}`}
                    >
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Hint */}
        <div className="p-3 bg-[#F1F4F8] border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1"><kbd className="bg-white px-1.5 py-0.5 rounded border border-slate-200 text-[10px]">↑</kbd> <kbd className="bg-white px-1.5 py-0.5 rounded border border-slate-200 text-[10px]">↓</kbd> Di chuyển</span>
            <span className="flex items-center gap-1"><kbd className="bg-white px-1.5 py-0.5 rounded border border-slate-200 text-[10px]">Enter</kbd> Mở</span>
          </div>
          <span className="font-display font-extrabold uppercase tracking-wider text-[#0F172A]">FM <span className="text-[#2563EB]">HUB</span></span>
        </div>
      </div>
    </div>
  );
}
