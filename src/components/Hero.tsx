import { useState } from 'react';
import { Download, ArrowRight, BookOpen, FolderCheck, ChevronDown, Database, ShieldCheck, Edit } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { type ResourceItem, type Category, toSlug } from '../types';
import { DEFAULT_RESOURCES } from '../defaultData';
import { getProviderName, sanitizeGameVersion } from '../utils';
import InstallPathHelper from './InstallPathHelper';

interface HeroProps {
  items?: ResourceItem[];
  onViewDetail?: (item: ResourceItem) => void;
  onDownload?: (item: ResourceItem) => void;
  selectedCategory?: Category;
  isAdmin?: boolean;
  starterPackIds?: string[];
  onEditStarterPack?: () => void;
}

export default function Hero({
  items = [],
  onViewDetail,
  onDownload,
  selectedCategory = 'All',
  isAdmin = false,
  starterPackIds = [],
  onEditStarterPack
}: HeroProps) {
  const navigate = useNavigate();
  const [showQuickGuide, setShowQuickGuide] = useState(false);
  const [quickGuideCat, setQuickGuideCat] = useState<string>('Face');

  const pool = items.length > 0 ? items : DEFAULT_RESOURCES;

  // Prioritize downloadable game resources (Việt hóa, Face, Logo, Kits, Tactics, Database, Mods)
  const downloadablePool = pool.filter(
    i => Boolean(i.downloadLink && i.downloadLink.trim() !== '' && i.downloadLink !== '#')
  );

  // Flagship resource: hot Việt hóa / Face / Tactics or first downloadable item
  const flagshipResource =
    downloadablePool.find(i => i.isHot && i.category === 'Việt hóa') ||
    downloadablePool.find(i => i.isHot) ||
    downloadablePool[0] ||
    pool[0];

  // Starter Pack (admin custom selection or default 3 essential mods excluding flagship)
  const customStarterPack = starterPackIds
    .map(id => pool.find(item => item.id === id))
    .filter((item): item is ResourceItem => Boolean(item));

  const starterPack = customStarterPack.length > 0
    ? customStarterPack
    : downloadablePool
        .filter(i => i.id !== flagshipResource?.id)
        .slice(0, 3);

  const countByCat = (cat: Category) =>
    pool.filter(i => i.category === cat || (Array.isArray(i.tags) && i.tags.includes(cat))).length;

  const quickShortcuts: { cat: Category; label: string; sub: string }[] = [
    { cat: 'Việt hóa', label: 'Việt Hóa', sub: 'Ngôn ngữ game' },
    { cat: 'Tactics', label: 'Chiến Thuật', sub: 'Sơ đồ .fmf' },
    { cat: 'Face', label: 'Facepack', sub: 'Ảnh cầu thủ' },
    { cat: 'Logo', label: 'Logo & Kits', sub: 'Huy hiệu CLB' },
    { cat: 'Database', label: 'Data Update', sub: 'Chuyển nhượng' },
    { cat: 'Database cầu thủ', label: 'Wonderkids', sub: 'Tra cứu CA/PA' },
  ];

  const handleOpenItem = (item: ResourceItem) => {
    if (onViewDetail) onViewDetail(item);
    else navigate(`/item/${item.id}`);
  };

  const handleDownloadItem = (item: ResourceItem) => {
    if (onDownload) onDownload(item);
    else handleOpenItem(item);
  };

  // Focused Sub-Page Gaming Banner
  if (selectedCategory !== 'All') {
    const isArticles = selectedCategory === 'Bài viết';
    const isGuide = selectedCategory === 'Guide';
    const isPlayerDb = selectedCategory === 'Database cầu thủ';
    const isFmVersion = selectedCategory === 'FM Version';

    return (
      <section className="relative border-b border-slate-200/90 bg-[#F1F4F8] tactical-grid-bg py-7 md:py-9 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#2563EB] mb-1.5">
              <span>Kho tài nguyên Football Manager</span>
              <span aria-hidden="true" className="text-slate-300">/</span>
              <span className="text-slate-500">{selectedCategory}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold uppercase tracking-tight text-[#0F172A] leading-[1.05] mb-2">
              {isArticles
                ? 'Tin tức & Phân tích Match Engine'
                : isGuide
                  ? 'Cẩm nang & Hướng dẫn Cài đặt'
                  : isPlayerDb
                    ? 'Database Cầu thủ & Wonderkids'
                    : isFmVersion
                      ? 'Kho Mod theo phiên bản FM'
                      : `Tài nguyên ${selectedCategory} Football Manager`}
            </h1>
            <p className="text-slate-600 text-sm leading-relaxed max-w-2xl">
              {isArticles
                ? 'Cập nhật tin tức chuyển nhượng, thay đổi gameplay và danh sách Wonderkids nổi bật qua các phiên bản.'
                : isGuide
                  ? 'Hướng dẫn chi tiết cách tải mod, thiết lập chiến thuật, đào tạo cầu thủ trẻ và tối ưu game dễ hiểu.'
                  : isPlayerDb
                    ? 'Tra cứu nhanh chỉ số CA/PA, độ tuổi, câu lạc bộ và giá chuyển nhượng các sao mai tiềm năng.'
                    : isFmVersion
                      ? 'Tổng hợp file Việt Hóa, Facepack, Logo, Kits và Tactics tương thích từng phiên bản FM27, FM26, FM24, FM23.'
                      : `Tổng hợp các gói ${selectedCategory} chọn lọc, kiểm duyệt link sạch kèm đường dẫn cài đặt chuẩn cho Windows & macOS.`}
            </p>
          </div>

          {!isArticles && !isPlayerDb && (
            <button
              type="button"
              onClick={() => {
                setQuickGuideCat(selectedCategory);
                setShowQuickGuide(prev => !prev);
              }}
              className="shrink-0 bg-[#FAFBFC] hover:bg-white border border-[#2563EB]/35 text-[#0F172A] px-4 py-2.5 rounded-md text-xs font-semibold flex items-center gap-2 transition-colors self-start md:self-auto shadow-sm"
            >
              <FolderCheck size={15} className="text-[#2563EB]" />
              <span>Hướng dẫn đường dẫn cài đặt</span>
              <ChevronDown size={14} className={`transition-transform ${showQuickGuide ? 'rotate-180' : ''}`} />
            </button>
          )}
        </div>

        {showQuickGuide && !isArticles && !isPlayerDb && (
          <div className="container mx-auto px-4 sm:px-6 mt-5 relative z-10">
            <InstallPathHelper
              category={selectedCategory}
              version="FM27"
              allowCategorySwitch={isGuide || isFmVersion}
            />
          </div>
        )}
      </section>
    );
  }

  const flagshipVersion = sanitizeGameVersion(flagshipResource?.version);
  const flagshipProvider = getProviderName(flagshipResource?.downloadLink);

  // Home View: Football Manager Soft Light Armory & Resource Spotlight
  return (
    <section className="relative border-b border-slate-200/90 bg-[#F1F4F8] tactical-grid-bg pt-5 pb-6 md:pt-7 md:pb-8 overflow-hidden">
      {/* Subtle Tactical Half-Pitch SVG Watermark Graphic (Zero blur, pure SVG stroke) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 260"
        className="pointer-events-none hidden lg:block absolute right-0 top-0 h-full w-[420px] opacity-[0.06] text-[#2563EB]"
        fill="none"
      >
        <rect x="20" y="10" width="390" height="240" stroke="currentColor" strokeWidth="1.5" />
        <line x1="20" y1="130" x2="410" y2="130" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="215" cy="130" r="46" stroke="currentColor" strokeWidth="1.5" />
        <rect x="135" y="10" width="160" height="58" stroke="currentColor" strokeWidth="1.5" />
        <rect x="135" y="192" width="160" height="58" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Top Armory Intro Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-200">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <ShieldCheck size={14} className="text-[#2563EB] shrink-0" />
            <span className="font-semibold text-[#0F172A]">Kho Tài Nguyên Football Manager</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span>Việt Hóa, Graphics, Tactics &amp; Database kiểm duyệt an toàn</span>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono tabular-nums text-slate-600">
            <span>
              <strong className="text-[#2563EB]">{downloadablePool.length}</strong> Gói tải về
            </span>
            <span aria-hidden="true" className="text-slate-300">/</span>
            <span>
              <strong className="text-[#B45309]">{pool.length}</strong> Tổng tài nguyên &amp; Guide
            </span>
          </div>
        </div>

        {/* 2-Column Showcase Split (7 Cols Flagship Mod + 5 Cols Starter Pack & Armory Shortcuts) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

          {/* Left: Flagship Resource Spotlight */}
          {flagshipResource && (
            <div className="lg:col-span-7 relative rounded-lg overflow-hidden border border-slate-300/80 bg-slate-900 flex flex-col justify-end min-h-[340px] sm:min-h-[390px] group shadow-sm">
              <img
                src={flagshipResource.image}
                alt={flagshipResource.title}
                referrerPolicy="no-referrer"
                decoding="async"
                fetchPriority="high"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              {/* Measured Contrast Scrim for Photographic Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-900/70 to-slate-900/20" />

              <div className="relative z-10 p-5 sm:p-7 space-y-3.5">
                {/* Unboxed Metadata Line */}
                <div className="flex items-center gap-2 text-xs text-slate-300 flex-wrap">
                  <span className="font-mono font-bold uppercase tracking-wider text-sky-300">
                    Tài nguyên nổi bật
                  </span>
                  <span aria-hidden="true" className="text-white/30">·</span>
                  <span className="text-white font-medium">{flagshipResource.category}</span>
                  {flagshipVersion && (
                    <>
                      <span aria-hidden="true" className="text-white/30">·</span>
                      <span className="font-mono text-amber-300 font-semibold">{flagshipVersion}</span>
                    </>
                  )}
                  {flagshipProvider && (
                    <>
                      <span aria-hidden="true" className="text-white/30">·</span>
                      <span>{flagshipProvider}</span>
                    </>
                  )}
                </div>

                <h1
                  onClick={() => handleOpenItem(flagshipResource)}
                  className="text-3xl sm:text-4xl lg:text-[2.65rem] font-display font-extrabold uppercase tracking-tight text-white leading-[1.06] cursor-pointer hover:text-sky-300 transition-colors max-w-2xl"
                >
                  {flagshipResource.title}
                </h1>

                {flagshipResource.summary && (
                  <p className="text-xs sm:text-sm text-slate-200 line-clamp-2 max-w-xl leading-relaxed">
                    {flagshipResource.summary}
                  </p>
                )}

                {/* Primary & Secondary Action Row */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => handleDownloadItem(flagshipResource)}
                    className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-md flex items-center gap-2 transition-colors whitespace-nowrap shadow-sm"
                  >
                    <Download size={15} />
                    <span>Tải về ngay {flagshipProvider ? `(${flagshipProvider})` : ''}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenItem(flagshipResource)}
                    className="bg-white/95 hover:bg-white text-[#0F172A] border border-slate-200 font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-md flex items-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <BookOpen size={15} className="text-[#2563EB]" />
                    <span>Hướng dẫn cài đặt</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Right: Starter Pack Mods + Quick Category Armory */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            {/* Essential Starter Mods List */}
            <div className="bg-[#FAFBFC] border border-slate-200/90 rounded-lg p-4 flex-1 flex flex-col justify-between shadow-sm">
              <div className="flex items-center justify-between gap-2 pb-2.5 mb-2 border-b border-slate-200">
                <h2 className="font-display font-bold text-lg uppercase tracking-wide text-[#0F172A]">
                  Gói Mod Thiết Yếu (Starter Pack)
                </h2>
                <div className="flex items-center gap-2 shrink-0">
                  {isAdmin && onEditStarterPack && (
                    <button
                      type="button"
                      onClick={onEditStarterPack}
                      className="text-[11px] font-semibold text-[#1D4ED8] hover:text-white bg-[#EFF6FF] hover:bg-[#2563EB] border border-blue-200 px-2 py-1 rounded flex items-center gap-1 transition-colors whitespace-nowrap"
                      title="Chỉnh sửa danh sách mod thiết yếu"
                    >
                      <Edit size={11} />
                      <span>Sửa gói mod</span>
                    </button>
                  )}
                  <span className="text-[11px] font-mono font-semibold text-[#2563EB] hidden sm:inline">Tải nhanh 1-Click</span>
                </div>
              </div>

              <div className="divide-y divide-slate-200/80">
                {starterPack.map((mod) => {
                  const ver = sanitizeGameVersion(mod.version);
                  const prov = getProviderName(mod.downloadLink);
                  const hasDownload = Boolean(mod.downloadLink && mod.downloadLink.trim() !== '' && mod.downloadLink !== '#');
                  return (
                    <div
                      key={mod.id || mod.title}
                      onClick={() => handleOpenItem(mod)}
                      className="py-2.5 flex items-center justify-between gap-3 cursor-pointer group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-14 h-11 rounded overflow-hidden shrink-0 bg-[#E8EEF5] border border-slate-200">
                          <img
                            src={mod.image}
                            alt={mod.title}
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                            <span className="font-semibold text-[#2563EB] uppercase">{mod.category}</span>
                            {ver && (
                              <>
                                <span aria-hidden="true" className="text-slate-300">·</span>
                                <span className="font-mono font-semibold text-[#0F172A]">{ver}</span>
                              </>
                            )}
                            {prov && (
                              <>
                                <span aria-hidden="true" className="text-slate-300">·</span>
                                <span className="truncate">{prov}</span>
                              </>
                            )}
                          </div>
                          <h3 className="font-display font-bold text-[15px] text-[#0F172A] group-hover:text-[#2563EB] transition-colors truncate">
                            {mod.title}
                          </h3>
                        </div>
                      </div>

                      {hasDownload ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDownloadItem(mod);
                          }}
                          className="shrink-0 p-2 rounded-md bg-[#F1F4F8] hover:bg-[#2563EB] text-[#2563EB] hover:text-white border border-slate-200 transition-colors"
                          title={`Tải về ${mod.title}`}
                        >
                          <Download size={14} />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenItem(mod);
                          }}
                          className="shrink-0 p-2 rounded-md bg-[#F1F4F8] hover:bg-[#2563EB] text-[#2563EB] hover:text-white border border-slate-200 transition-colors"
                          title={`Xem chi tiết ${mod.title}`}
                        >
                          <BookOpen size={14} />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Armory Category Shortcuts */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {quickShortcuts.map(({ cat, label, sub }) => {
                const isDb = cat === 'Database cầu thủ';
                const count = isDb ? 'CA/PA' : countByCat(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => navigate(`/${toSlug(cat)}`)}
                    className="text-left p-3 rounded-md bg-[#FAFBFC] hover:bg-white border border-slate-200/90 hover:border-[#2563EB]/45 transition-colors group shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-1 mb-0.5">
                      <span className="font-display font-bold text-sm uppercase tracking-wide text-[#0F172A] group-hover:text-[#2563EB] transition-colors truncate">
                        {label}
                      </span>
                      {isDb ? (
                        <Database size={12} className="text-[#B45309] shrink-0" />
                      ) : (
                        <span className="text-[11px] font-mono tabular-nums text-[#2563EB] font-semibold">
                          {count}
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">{sub}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Full-Width 3-Step Quick Install Guide Strip (Compact & Interactive) */}
        <div className="mt-6 bg-[#FAFBFC] border border-slate-200/90 rounded-lg overflow-hidden shadow-sm">
          <div className="px-4 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
              <span className="font-display font-bold text-sm uppercase tracking-wide text-[#B45309]">
                Hướng dẫn cài Mod FM27 chuẩn:
              </span>
              <span className="text-slate-700">
                <strong className="font-mono text-[#2563EB] mr-1">01.</strong> Thoát game &amp; giải nén pack
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-slate-300">→</span>
              <span className="text-slate-700">
                <strong className="font-mono text-[#2563EB] mr-1">02.</strong> Chép vào Football Manager 27 (đúng loại mod)
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-slate-300">→</span>
              <span className="text-slate-700">
                <strong className="font-mono text-[#2563EB] mr-1">03.</strong> Mở FM27 &amp; kiểm tra hiển thị
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowQuickGuide(prev => !prev)}
              className="shrink-0 bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-3.5 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 transition-colors self-start lg:self-auto whitespace-nowrap"
            >
              <FolderCheck size={14} />
              <span>{showQuickGuide ? 'Thu gọn đường dẫn' : 'Xem hướng dẫn cài từng loại Mod'}</span>
              <ArrowRight size={13} className={`transition-transform ${showQuickGuide ? 'rotate-90' : ''}`} />
            </button>
          </div>

          {showQuickGuide && (
            <div className="p-4 pt-3 border-t border-slate-200 bg-[#F1F4F8] space-y-3">
              <div className="flex items-center gap-1.5 flex-wrap text-xs">
                <span className="text-slate-600 mr-1 font-medium">Chọn loại Mod muốn cài:</span>
                {['Face', 'Logo', 'Kits', 'Tactics', 'Database', 'Mods', 'Skin', 'Việt hóa', 'Tools'].map(cat => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setQuickGuideCat(cat)}
                    className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      quickGuideCat === cat
                        ? 'bg-[#2563EB] text-white'
                        : 'bg-[#FAFBFC] text-slate-600 hover:text-[#0F172A] border border-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <InstallPathHelper category={quickGuideCat} version="FM27" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
