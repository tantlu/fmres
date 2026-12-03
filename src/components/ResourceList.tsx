import { useState, useMemo } from 'react';
import { Search, Plus, LayoutGrid, Table } from 'lucide-react';
import { type ResourceItem } from '../types';
import ResourceCard from './ResourceCard';
import CompactTableView from './CompactTableView';

interface ResourceListProps {
  isLoading: boolean;
  items: ResourceItem[];
  isAdmin: boolean;
  selectedCategory?: string;
  onEdit?: (item: ResourceItem) => void;
  onDuplicate?: (item: ResourceItem) => void;
  onDelete?: (id: string) => void;
  onViewDetail: (item: ResourceItem) => void;
  onLike: (item: ResourceItem) => void;
  onDonate: (item: ResourceItem) => void;
  onDownload?: (item: ResourceItem) => void;
  onAddNew: () => void;
  filterVersion?: string;
  onResetVersion?: () => void;
}

type ModSubFilter = 'all' | 'viethoa' | 'tactics' | 'graphics' | 'dbmods';

export default function ResourceList({
  isLoading,
  items,
  isAdmin,
  selectedCategory = 'All',
  onEdit,
  onDuplicate,
  onDelete,
  onViewDetail,
  onLike,
  onDonate,
  onDownload,
  onAddNew,
  filterVersion,
  onResetVersion
}: ResourceListProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [sortBy, setSortBy] = useState<'newest' | 'views' | 'likes' | 'title'>('newest');
  const [modSubFilter, setModSubFilter] = useState<ModSubFilter>('all');

  const sortedItems = useMemo(() => {
    return [...items].sort((a, b) => {
      if (sortBy === 'views') return (b.views || 0) - (a.views || 0);
      if (sortBy === 'likes') return (b.likes || 0) - (a.likes || 0);
      if (sortBy === 'title') return a.title.localeCompare(b.title, 'vi');
      return (b.date || '').localeCompare(a.date || '');
    });
  }, [items, sortBy]);

  // On Home ('All') in grid mode: Stream 1 = Resource Packs & Mods (Primary 3-col Gaming Grid), Stream 2 = Articles & Guides
  const shouldSplitStreams = selectedCategory === 'All' && viewMode === 'grid';

  const downloadableResources = useMemo(() => {
    const base = sortedItems.filter(i => i.category !== 'Bài viết');
    if (modSubFilter === 'all') return base;
    if (modSubFilter === 'viethoa') return base.filter(i => i.category === 'Việt hóa');
    if (modSubFilter === 'tactics') return base.filter(i => i.category === 'Tactics' || i.category === 'Guide');
    if (modSubFilter === 'graphics') return base.filter(i => ['Face', 'Logo', 'Kits'].includes(i.category));
    if (modSubFilter === 'dbmods') return base.filter(i => ['Database', 'Mods'].includes(i.category));
    return base;
  }, [sortedItems, modSubFilter]);

  const editorialArticles = useMemo(
    () => sortedItems.filter(i => i.category === 'Bài viết'),
    [sortedItems]
  );

  // 1. Loading State
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="bg-[#FAFBFC] rounded-md overflow-hidden border border-slate-200 h-80 opacity-80">
            <div className="h-44 bg-[#E8EEF5]"></div>
            <div className="p-5 space-y-3">
              <div className="h-3 bg-[#E8EEF5] rounded w-1/3"></div>
              <div className="h-5 bg-[#E8EEF5] rounded w-4/5"></div>
              <div className="h-3 bg-[#E8EEF5] rounded w-1/2 mt-4"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // 2. Empty State
  if (items.length === 0) {
    return (
      <div className="text-center py-16 px-4 bg-[#FAFBFC] rounded-lg border border-dashed border-slate-300">
        <div className="inline-flex p-4 bg-[#F1F4F8] rounded-md mb-4 border border-slate-200 text-slate-500">
          <Search size={28} />
        </div>
        <h4 className="text-[#0F172A] text-xl font-display font-bold uppercase tracking-wide mb-1">
          {filterVersion && filterVersion !== 'All'
            ? `Chưa có tài nguyên cho phiên bản ${filterVersion}`
            : 'Không tìm thấy tài nguyên phù hợp'}
        </h4>
        <p className="text-slate-600 text-sm max-w-md mx-auto">
          {filterVersion && filterVersion !== 'All'
            ? `Chuyên mục hiện tại chưa có mục nào dành riêng cho ${filterVersion}. Hãy quay lại xem tất cả phiên bản.`
            : 'Thử tìm kiếm với từ khóa khác hoặc chuyển sang chuyên mục khác.'}
        </p>

        <div className="flex items-center justify-center gap-3 mt-6 flex-wrap">
          {filterVersion && filterVersion !== 'All' && onResetVersion && (
            <button
              type="button"
              onClick={onResetVersion}
              className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs px-5 py-2.5 rounded-md transition-colors"
            >
              Xem tất cả phiên bản
            </button>
          )}

          {isAdmin && (
            <button
              type="button"
              onClick={onAddNew}
              className="bg-[#F1F4F8] hover:bg-[#E2E8F0] text-[#0F172A] font-semibold text-xs px-5 py-2.5 rounded-md flex items-center gap-2 border border-slate-200 transition-colors"
            >
              <Plus size={15} /> Thêm tài nguyên mới
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Toolbar: Count + Sort + View Switcher */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div className="text-xs text-slate-600 tabular-nums">
          Đang hiển thị <strong className="text-[#2563EB] font-mono">{items.length}</strong> mục tài nguyên
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto justify-between sm:justify-end flex-wrap">
          {/* Segmented Sort Control */}
          <div className="flex items-center gap-1 bg-[#FAFBFC] p-1 rounded-md border border-slate-200 text-xs">
            <button
              type="button"
              onClick={() => setSortBy('newest')}
              className={`px-3 py-1 rounded font-medium transition-colors whitespace-nowrap ${
                sortBy === 'newest'
                  ? 'bg-[#E8EEF5] text-[#0F172A] font-semibold'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              Mới nhất
            </button>
            <button
              type="button"
              onClick={() => setSortBy('views')}
              className={`px-3 py-1 rounded font-medium transition-colors whitespace-nowrap ${
                sortBy === 'views'
                  ? 'bg-[#E8EEF5] text-[#0F172A] font-semibold'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              Tải / Xem nhiều
            </button>
            <button
              type="button"
              onClick={() => setSortBy('likes')}
              className={`px-3 py-1 rounded font-medium transition-colors whitespace-nowrap ${
                sortBy === 'likes'
                  ? 'bg-[#E8EEF5] text-[#0F172A] font-semibold'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              Yêu thích
            </button>
          </div>

          {/* View Mode Switcher */}
          <div className="flex items-center gap-1 bg-[#FAFBFC] p-1 rounded-md border border-slate-200 text-xs">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`px-2.5 py-1 rounded font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                viewMode === 'grid'
                  ? 'bg-[#2563EB] text-white'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              <LayoutGrid size={13} />
              <span>Thẻ Game</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`px-2.5 py-1 rounded font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                viewMode === 'table'
                  ? 'bg-[#2563EB] text-white'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              <Table size={13} />
              <span>Bảng tra cứu</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content View */}
      {viewMode === 'table' ? (
        <CompactTableView
          items={sortedItems}
          isAdmin={isAdmin}
          onViewDetail={onViewDetail}
          onLike={onLike}
          onDonate={onDonate}
          onDownload={onDownload}
          onEdit={onEdit}
          onDuplicate={onDuplicate}
          onDelete={onDelete}
        />
      ) : shouldSplitStreams ? (
        <div className="space-y-12">
          {/* STREAM 1: Primary Game Mods, Việt Hóa, Graphics & Tactics Grid */}
          <section aria-labelledby="stream-mods-heading">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-4 mb-5 border-b border-slate-200">
              <div>
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#2563EB] mb-1">
                  Kho tải tài nguyên chính thức
                </div>
                <h3 id="stream-mods-heading" className="text-2xl sm:text-3xl font-display font-extrabold uppercase tracking-tight text-[#0F172A]">
                  Việt Hóa, Graphics, Tactics &amp; Guide Cài Đặt
                </h3>
              </div>

              {/* Quick Sub-category Filter */}
              <div className="flex items-center gap-1 flex-wrap bg-[#FAFBFC] p-1 rounded-md border border-slate-200 text-xs">
                {[
                  { id: 'all', label: 'Tất cả Mod' },
                  { id: 'viethoa', label: 'Việt Hóa' },
                  { id: 'tactics', label: 'Tactics & Guide' },
                  { id: 'graphics', label: 'Face / Logo / Kits' },
                  { id: 'dbmods', label: 'Database & Mods' },
                ].map(tab => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setModSubFilter(tab.id as ModSubFilter)}
                    className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors whitespace-nowrap ${
                      modSubFilter === tab.id
                        ? 'bg-[#2563EB] text-white'
                        : 'text-slate-600 hover:text-[#0F172A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {downloadableResources.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {downloadableResources.map(item => (
                  <ResourceCard
                    key={item.id || item.title}
                    item={item}
                    isAdmin={isAdmin}
                    onEdit={onEdit}
                    onDuplicate={onDuplicate}
                    onDelete={onDelete}
                    onViewDetail={onViewDetail}
                    onLike={onLike}
                    onDonate={onDonate}
                    onDownload={onDownload}
                  />
                ))}
              </div>
            ) : (
              <div className="py-10 text-center bg-[#FAFBFC] border border-slate-200 rounded-md text-xs text-slate-600">
                Chưa có gói mod nào khớp bộ lọc này ở phiên bản hiện tại.{' '}
                <button
                  type="button"
                  onClick={() => setModSubFilter('all')}
                  className="text-[#2563EB] font-semibold underline ml-1"
                >
                  Xem tất cả Mod
                </button>
              </div>
            )}
          </section>

          {/* STREAM 2: Match Engine News, Wonderkids & Community Articles */}
          {editorialArticles.length > 0 && (
            <section aria-labelledby="stream-editorial-heading">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 mb-5 border-b border-slate-200">
                <div>
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#B45309] mb-1">
                    Tin tức &amp; Phân tích Game
                  </div>
                  <h3 id="stream-editorial-heading" className="text-2xl font-display font-extrabold uppercase tracking-tight text-[#0F172A]">
                    Bài viết Match Engine &amp; Wonderkids
                  </h3>
                </div>
                <span className="text-xs text-slate-600">
                  Cập nhật thông tin FM27, FM26 và đánh giá cầu thủ trẻ
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {editorialArticles.map(item => (
                  <ResourceCard
                    key={item.id || item.title}
                    item={item}
                    isAdmin={isAdmin}
                    onEdit={onEdit}
                    onDuplicate={onDuplicate}
                    onDelete={onDelete}
                    onViewDetail={onViewDetail}
                    onLike={onLike}
                    onDonate={onDonate}
                    onDownload={onDownload}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      ) : (
        /* Category-specific Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {sortedItems.map(item => (
            <ResourceCard
              key={item.id || item.title}
              item={item}
              isAdmin={isAdmin}
              onEdit={onEdit}
              onDuplicate={onDuplicate}
              onDelete={onDelete}
              onViewDetail={onViewDetail}
              onLike={onLike}
              onDonate={onDonate}
              onDownload={onDownload}
            />
          ))}
        </div>
      )}
    </div>
  );
}
