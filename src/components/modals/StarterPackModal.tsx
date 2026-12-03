import { useState, useMemo } from 'react';
import { X, Save, ArrowUp, ArrowDown, Trash2, Plus, Search, RotateCcw, Sparkles } from 'lucide-react';
import { type ResourceItem } from '../../types';
import { sanitizeGameVersion, getProviderName } from '../../utils';

interface StarterPackModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: ResourceItem[];
  currentIds: string[];
  onSave: (selectedIds: string[]) => Promise<void> | void;
}

const MAX_STARTER_ITEMS = 5;

export default function StarterPackModal({
  isOpen,
  onClose,
  items,
  currentIds,
  onSave
}: StarterPackModalProps) {
  const [prevOpen, setPrevOpen] = useState(isOpen);
  const [selectedIds, setSelectedIds] = useState<string[]>(currentIds);
  const [searchTerm, setSearchTerm] = useState('');
  const [catFilter, setCatFilter] = useState<string>('All');
  const [saving, setSaving] = useState(false);

  if (isOpen !== prevOpen) {
    setPrevOpen(isOpen);
    if (isOpen) {
      setSelectedIds(currentIds);
      setSearchTerm('');
      setCatFilter('All');
    }
  }

  const itemMap = useMemo(() => {
    const map = new Map<string, ResourceItem>();
    items.forEach(item => {
      if (item.id) map.set(item.id, item);
    });
    return map;
  }, [items]);

  const selectedItems = useMemo(
    () => selectedIds.map(id => itemMap.get(id)).filter((i): i is ResourceItem => Boolean(i)),
    [selectedIds, itemMap]
  );

  const availableItems = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return items.filter(item => {
      if (!item.id || selectedIds.includes(item.id)) return false;
      if (catFilter !== 'All' && item.category !== catFilter) return false;
      if (q) {
        const title = (item.title || '').toLowerCase();
        const cat = (item.category || '').toLowerCase();
        const author = (item.author || '').toLowerCase();
        if (!title.includes(q) && !cat.includes(q) && !author.includes(q)) return false;
      }
      return true;
    });
  }, [items, selectedIds, searchTerm, catFilter]);

  if (!isOpen) return null;

  const moveItem = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= selectedIds.length) return;
    const next = [...selectedIds];
    [next[index], next[target]] = [next[target], next[index]];
    setSelectedIds(next);
  };

  const removeItem = (id: string) => {
    setSelectedIds(prev => prev.filter(itemId => itemId !== id));
  };

  const addItem = (id: string) => {
    if (selectedIds.length >= MAX_STARTER_ITEMS || selectedIds.includes(id)) return;
    setSelectedIds(prev => [...prev, id]);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSave(selectedIds);
      onClose();
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    setSaving(true);
    try {
      await onSave([]);
      onClose();
    } finally {
      setSaving(false);
    }
  };

  const filterCats = ['All', 'Việt hóa', 'Face', 'Logo', 'Kits', 'Tactics', 'Database', 'Mods', 'Guide'];

  return (
    <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-[75] p-4" onClick={onClose}>
      <div
        className="bg-[#FAFBFC] rounded-xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-xl border border-slate-200 overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between gap-3 bg-[#FAFBFC]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-[#EFF6FF] text-[#2563EB] border border-blue-200 shrink-0">
              <Sparkles size={17} />
            </div>
            <div>
              <h2 className="text-lg font-display font-bold uppercase tracking-wide text-[#0F172A]">
                Chỉnh sửa Gói Mod Thiết Yếu (Starter Pack)
              </h2>
              <p className="text-xs text-[#475569]">
                Chọn tối đa {MAX_STARTER_ITEMS} tài nguyên quan trọng nhất để hiển thị ngay đầu trang cho người mới bắt đầu game.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-md text-[#64748B] hover:text-[#0F172A] hover:bg-[#E8EEF5] transition-colors shrink-0"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-6 flex-1">
          {/* Selected Starter Pack List */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#1D4ED8]">
                Đang hiển thị ({selectedItems.length}/{MAX_STARTER_ITEMS})
              </h3>
              <span className="text-[11px] text-[#64748B]">Sắp xếp thứ tự ưu tiên từ trên xuống dưới</span>
            </div>

            {selectedItems.length === 0 ? (
              <div className="p-4 rounded-lg bg-[#F1F4F8] border border-dashed border-slate-300 text-xs text-[#475569] text-center">
                Chưa chọn mục thủ công nào. Chọn thêm từ danh sách bên dưới hoặc nhấn Lưu để dùng tự động 3 mod mới nhất.
              </div>
            ) : (
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg bg-white overflow-hidden">
                {selectedItems.map((item, idx) => {
                  const ver = sanitizeGameVersion(item.version);
                  const prov = getProviderName(item.downloadLink);
                  return (
                    <div key={item.id} className="p-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-6 h-6 rounded bg-[#EFF6FF] text-[#1D4ED8] font-mono text-xs font-bold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <div className="w-12 h-9 rounded bg-[#E8EEF5] border border-slate-200 overflow-hidden shrink-0">
                          <img
                            src={item.image}
                            alt={item.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                            onError={(e) => { e.currentTarget.style.display = 'none'; }}
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 text-[11px] text-[#64748B]">
                            <span className="font-semibold text-[#2563EB] uppercase">{item.category}</span>
                            {ver && (
                              <>
                                <span aria-hidden="true" className="text-slate-300">·</span>
                                <span className="font-mono font-semibold text-[#0F172A]">{ver}</span>
                              </>
                            )}
                            {prov && item.downloadLink && (
                              <>
                                <span aria-hidden="true" className="text-slate-300">·</span>
                                <span>{prov}</span>
                              </>
                            )}
                          </div>
                          <div className="text-xs font-bold text-[#0F172A] truncate">{item.title}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => moveItem(idx, -1)}
                          disabled={idx === 0}
                          className="p-1.5 rounded border border-slate-200 bg-[#F1F4F8] hover:bg-[#E8EEF5] disabled:opacity-40 text-[#475569] hover:text-[#0F172A] transition-colors"
                          title="Đưa lên trên"
                        >
                          <ArrowUp size={13} />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveItem(idx, 1)}
                          disabled={idx === selectedItems.length - 1}
                          className="p-1.5 rounded border border-slate-200 bg-[#F1F4F8] hover:bg-[#E8EEF5] disabled:opacity-40 text-[#475569] hover:text-[#0F172A] transition-colors"
                          title="Đưa xuống dưới"
                        >
                          <ArrowDown size={13} />
                        </button>
                        <button
                          type="button"
                          onClick={() => item.id && removeItem(item.id)}
                          className="p-1.5 rounded border border-rose-200 bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white transition-colors ml-1"
                          title="Bỏ khỏi Starter Pack"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Available Resources Picker */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#475569]">
                Thêm tài nguyên từ thư viện ({availableItems.length})
              </h3>
              <div className="relative w-full sm:w-64">
                <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  placeholder="Tìm tên mod, tác giả..."
                  className="w-full bg-white border border-slate-300 rounded-md py-1.5 pl-8 pr-3 text-xs text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
                />
              </div>
            </div>

            <div className="flex items-center gap-1 flex-wrap">
              {filterCats.map(cat => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCatFilter(cat)}
                  className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    catFilter === cat
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-[#F1F4F8] text-[#475569] hover:text-[#0F172A] border border-slate-200'
                  }`}
                >
                  {cat === 'All' ? 'Tất cả' : cat}
                </button>
              ))}
            </div>

            <div className="max-h-60 overflow-y-auto divide-y divide-slate-200 border border-slate-200 rounded-lg bg-white">
              {availableItems.length === 0 ? (
                <div className="p-6 text-center text-xs text-[#64748B]">
                  Không còn tài nguyên phù hợp để thêm.
                </div>
              ) : (
                availableItems.map(item => {
                  const ver = sanitizeGameVersion(item.version);
                  const hasLink = Boolean(item.downloadLink && item.downloadLink.trim() !== '' && item.downloadLink !== '#');
                  return (
                    <div key={item.id} className="p-2.5 flex items-center justify-between gap-3 hover:bg-[#F1F4F8]/70 transition-colors">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-[11px] text-[#64748B]">
                          <span className="font-semibold text-[#2563EB] uppercase">{item.category}</span>
                          {ver && (
                            <>
                              <span aria-hidden="true" className="text-slate-300">·</span>
                              <span className="font-mono font-semibold text-[#0F172A]">{ver}</span>
                            </>
                          )}
                          {!hasLink && (
                            <>
                              <span aria-hidden="true" className="text-slate-300">·</span>
                              <span className="text-[#B45309]">Guide / Bài viết</span>
                            </>
                          )}
                        </div>
                        <div className="text-xs font-semibold text-[#0F172A] truncate">{item.title}</div>
                      </div>

                      <button
                        type="button"
                        onClick={() => item.id && addItem(item.id)}
                        disabled={selectedIds.length >= MAX_STARTER_ITEMS}
                        className="shrink-0 bg-[#EFF6FF] hover:bg-[#2563EB] disabled:opacity-40 text-[#1D4ED8] hover:text-white border border-blue-200 px-2.5 py-1.5 rounded text-xs font-bold flex items-center gap-1 transition-colors whitespace-nowrap"
                      >
                        <Plus size={13} />
                        <span>Thêm</span>
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 bg-[#FAFBFC] flex items-center justify-between gap-3 flex-wrap">
          <button
            type="button"
            onClick={handleReset}
            disabled={saving}
            className="text-xs font-semibold text-[#475569] hover:text-[#0F172A] px-3 py-2 rounded-lg border border-slate-200 bg-[#F1F4F8] hover:bg-[#E8EEF5] flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <RotateCcw size={13} />
            <span>Dùng mặc định tự động</span>
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-[#475569] hover:text-[#0F172A] bg-[#F1F4F8] hover:bg-[#E8EEF5] border border-slate-200 transition-colors whitespace-nowrap"
            >
              Hủy bỏ
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-50 text-white font-bold text-xs px-5 py-2 rounded-lg flex items-center gap-1.5 transition-colors shadow-sm whitespace-nowrap"
            >
              <Save size={14} />
              <span>{saving ? 'Đang lưu...' : 'Lưu Starter Pack'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
