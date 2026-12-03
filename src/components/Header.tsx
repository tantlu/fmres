import { useState, useRef, useEffect } from 'react';
import { Search, LogOut, User, Plus, X, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES, toSlug, type Category } from '../types';

interface HeaderProps {
  selectedCategory: Category;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  isAdmin: boolean;
  userEmail?: string;
  onLoginClick: () => void;
  onLogoutClick: () => void;
  onAddItemClick: () => void;
  onOpenCommandPalette?: () => void;
}

export default function Header({
  selectedCategory,
  searchTerm,
  setSearchTerm,
  isAdmin,
  userEmail,
  onLoginClick,
  onLogoutClick,
  onAddItemClick,
  onOpenCommandPalette
}: HeaderProps) {
  const navigate = useNavigate();
  const [isModsMenuOpen, setIsModsMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsModsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const modCategories: Category[] = ['Face', 'Logo', 'Kits', 'Database', 'Mods', 'FM Version'];
  const isModActive = modCategories.includes(selectedCategory);

  const renderVietnamFlag = () => (
    <span
      aria-hidden="true"
      className="relative inline-flex items-center justify-center w-[20px] h-[14px] rounded-[2px] overflow-hidden shadow-sm border border-red-800/30 vn-flag-wave shrink-0"
    >
      <svg viewBox="0 0 30 20" className="w-full h-full block">
        <rect width="30" height="20" fill="#DA251D" />
        <polygon
          points="15,4 16.76,9.41 22.45,9.41 17.85,12.75 19.61,18.16 15,14.82 10.39,18.16 12.15,12.75 7.55,9.41 13.24,9.41"
          fill="#FFCD00"
        />
      </svg>
    </span>
  );

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FAFBFC] border-b border-slate-200/90">
      <div className="container mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4 lg:gap-8">
        
        {/* Zone 1: Athletic Gaming Brand Wordmark */}
        <button
          type="button"
          onClick={() => navigate('/')}
          className="font-display font-extrabold text-2xl tracking-wide uppercase text-[#0F172A] hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0 text-left"
        >
          FM <span className="text-[#2563EB]">HUB</span>
        </button>

        {/* Zone 2: Clean Single-Line Navigation Links (Resource-First) */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          <button
            type="button"
            onClick={() => navigate('/')}
            className={`py-4 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              selectedCategory === 'All'
                ? 'border-[#2563EB] text-[#0F172A] font-semibold'
                : 'border-transparent text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            Trang chủ
          </button>

          {/* Dropdown for Mod Resources */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setIsModsMenuOpen(prev => !prev)}
              className={`py-4 border-b-2 transition-colors flex items-center gap-1 whitespace-nowrap shrink-0 ${
                isModActive
                  ? 'border-[#2563EB] text-[#0F172A] font-semibold'
                  : 'border-transparent text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              <span>{isModActive ? selectedCategory : 'Tài nguyên Mod'}</span>
              <ChevronDown size={14} className={`transition-transform duration-150 ${isModsMenuOpen ? 'rotate-180' : ''}`} />
            </button>

            {isModsMenuOpen && (
              <div className="absolute left-0 mt-0 w-48 bg-[#FAFBFC] border border-slate-200 rounded-md shadow-lg py-1.5 z-50">
                {modCategories.map(cat => {
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        navigate(`/${toSlug(cat)}`);
                        setIsModsMenuOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-xs transition-colors ${
                        isActive
                          ? 'bg-[#EFF6FF] text-[#2563EB] font-semibold'
                          : 'text-slate-600 hover:text-[#0F172A] hover:bg-slate-100'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => navigate(`/${toSlug('Tactics')}`)}
            className={`py-4 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              selectedCategory === 'Tactics'
                ? 'border-[#2563EB] text-[#0F172A] font-semibold'
                : 'border-transparent text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            Chiến thuật
          </button>

          <button
            type="button"
            onClick={() => navigate(`/${toSlug('Việt hóa')}`)}
            className={`py-4 border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 group ${
              selectedCategory === 'Việt hóa'
                ? 'border-[#DA251D] text-[#B91C1C] font-bold'
                : 'border-transparent text-slate-700 hover:text-[#B91C1C]'
            }`}
          >
            {renderVietnamFlag()}
            <span>Việt hóa</span>
          </button>

          <button
            type="button"
            onClick={() => navigate(`/${toSlug('Guide')}`)}
            className={`py-4 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              selectedCategory === 'Guide'
                ? 'border-[#2563EB] text-[#0F172A] font-semibold'
                : 'border-transparent text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            Guide
          </button>

          <button
            type="button"
            onClick={() => navigate(`/${toSlug('Bài viết')}`)}
            className={`py-4 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              selectedCategory === 'Bài viết'
                ? 'border-[#2563EB] text-[#0F172A] font-semibold'
                : 'border-transparent text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            Bài viết
          </button>
        </nav>

        {/* Zone 3: Search & Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Desktop Search */}
          <div className="relative hidden sm:block">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Tìm mod, tactic, face..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-[#F1F4F8] border border-slate-200 rounded-md py-1.5 pl-8 pr-11 text-xs text-[#0F172A] focus:outline-none focus:border-[#2563EB] focus:bg-white w-44 md:w-52 transition-colors placeholder:text-slate-400"
            />
            {searchTerm ? (
              <button 
                type="button"
                onClick={() => setSearchTerm('')} 
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                title="Xóa tìm kiếm"
              >
                <X size={13} />
              </button>
            ) : onOpenCommandPalette ? (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-mono text-slate-500 bg-white px-1.5 py-0.5 rounded border border-slate-200 hover:text-[#2563EB] hover:border-[#2563EB]/40"
                title="Tìm kiếm nhanh (Ctrl + K)"
              >
                ⌘K
              </button>
            ) : null}
          </div>

          {/* Mobile Search Toggle */}
          <button
            type="button"
            onClick={() => setIsMobileSearchOpen(prev => !prev)}
            className="sm:hidden p-2 text-slate-600 hover:text-[#0F172A] rounded-md border border-slate-200 bg-[#F1F4F8]"
            aria-label="Tìm kiếm"
          >
            <Search size={15} />
          </button>

          {isAdmin ? (
            <div className="flex items-center gap-2 shrink-0">
              <button 
                type="button"
                onClick={onAddItemClick} 
                className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-3.5 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
              >
                <Plus size={14} /> <span>Đăng bài</span>
              </button>
              <button 
                type="button"
                onClick={onLogoutClick} 
                className="text-slate-500 hover:text-rose-600 p-1.5 rounded-md border border-slate-200 hover:border-rose-300 bg-[#F1F4F8] transition-colors"
                title="Đăng xuất"
              >
                <LogOut size={15} />
              </button>
            </div>
          ) : (
            <button 
              type="button"
              onClick={onLoginClick} 
              className="text-[#0F172A] hover:border-[#2563EB]/50 px-3.5 py-1.5 rounded-md text-xs font-semibold border border-slate-200 bg-[#F1F4F8] hover:bg-[#E8EEF5] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
              title="Đăng nhập quản trị"
            >
              <User size={13} className="text-[#2563EB]" />
              <span>Đăng nhập</span>
            </button>
          )}
        </div>
      </div>

      {/* Expandable Mobile Search Bar */}
      {isMobileSearchOpen && (
        <div className="sm:hidden px-4 py-2 border-t border-slate-200 bg-[#FAFBFC]">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              autoFocus
              placeholder="Tìm mod, việt hóa, tactics, facepack..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#F1F4F8] border border-slate-200 rounded-md py-2 pl-9 pr-9 text-xs text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Compact Mobile Navigation Tabs */}
      <div className="lg:hidden border-t border-slate-200 bg-[#FAFBFC]">
        <div className="flex overflow-x-auto px-4 gap-4 scrollbar-hide">
          {CATEGORIES.filter(c => c !== 'Database cầu thủ').map(cat => {
            const isActive = selectedCategory === cat;
            const isVietHoa = cat === 'Việt hóa';
            return (
              <button
                key={cat}
                type="button"
                onClick={() => cat === 'All' ? navigate('/') : navigate(`/${toSlug(cat)}`)}
                className={`whitespace-nowrap py-2.5 text-xs font-medium border-b-2 transition-colors shrink-0 flex items-center gap-1.5 ${
                  isActive 
                    ? isVietHoa
                      ? 'border-[#DA251D] text-[#B91C1C] font-bold'
                      : 'border-[#2563EB] text-[#0F172A] font-semibold' 
                    : isVietHoa
                      ? 'border-transparent text-slate-700 hover:text-[#B91C1C]'
                      : 'border-transparent text-slate-500 hover:text-[#0F172A]'
                }`}
              >
                {isVietHoa && renderVietnamFlag()}
                <span>{cat === 'All' ? 'Trang chủ' : cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      {isAdmin && (
        <div className="bg-[#EFF6FF] text-[#1D4ED8] text-[11px] font-medium text-center py-1 border-t border-slate-200">
          <span>Quản trị viên: <strong className="text-[#0F172A]">{userEmail}</strong></span>
        </div>
      )}
    </header>
  );
}
