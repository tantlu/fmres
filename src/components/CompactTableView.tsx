import { Eye, Heart, Edit, ArrowRight, Coffee, Download, Copy, Trash2 } from 'lucide-react';
import { type ResourceItem } from '../types';
import { sanitizeGameVersion, getProviderName } from '../utils';

interface CompactTableProps {
  items: ResourceItem[];
  isAdmin?: boolean;
  onViewDetail: (item: ResourceItem) => void;
  onLike: (item: ResourceItem) => void;
  onDonate?: (item: ResourceItem) => void;
  onDownload?: (item: ResourceItem) => void;
  onEdit?: (item: ResourceItem) => void;
  onDuplicate?: (item: ResourceItem) => void;
  onDelete?: (id: string) => void;
}

export default function CompactTableView({
  items,
  isAdmin,
  onViewDetail,
  onLike,
  onDonate,
  onDownload,
  onEdit,
  onDuplicate,
  onDelete,
}: CompactTableProps) {
  return (
    <div className="w-full overflow-x-auto bg-[#FAFBFC] rounded-xl border border-slate-200 shadow-sm card-optimize">
      <table className="w-full text-left border-collapse text-xs md:text-sm">
        <thead>
          <tr className="border-b border-slate-200 bg-[#E8EEF5]/70 text-slate-600 font-semibold uppercase text-[11px] tracking-wider">
            <th className="py-3 px-4">Tài nguyên / Bài viết</th>
            <th className="py-3 px-3 whitespace-nowrap">Phiên bản</th>
            <th className="py-3 px-3 whitespace-nowrap hidden sm:table-cell">Tác giả</th>
            <th className="py-3 px-3 whitespace-nowrap hidden md:table-cell">Lượt xem &amp; Thích</th>
            <th className="py-3 px-3 whitespace-nowrap hidden lg:table-cell">Nguồn</th>
            <th className="py-3 px-4 text-right">Thao tác</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200/80">
          {items.map((item) => {
            const displayVersion = sanitizeGameVersion(item.version);
            const isArticle = item.category === 'Bài viết';
            const isGuide = item.category === 'Guide';
            const hasDownload = Boolean(item.downloadLink && item.downloadLink.trim() !== '' && item.downloadLink !== '#');
            const providerName = getProviderName(item.downloadLink);

            return (
              <tr
                key={item.id || item.title}
                onClick={() => onViewDetail(item)}
                className="hover:bg-[#E8EEF5]/50 cursor-pointer transition-colors group"
              >
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-lg bg-[#E8EEF5] overflow-hidden shrink-0 border border-slate-200">
                      <img
                        src={item.image}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    </div>
                    <div className="min-w-0 max-w-[280px] sm:max-w-md">
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mb-0.5">
                        <span className={isGuide ? 'text-[#B45309] font-bold uppercase' : 'text-[#2563EB] font-bold uppercase'}>
                          {item.category}
                        </span>
                        {item.readTime && (
                          <>
                            <span aria-hidden="true" className="text-slate-300">·</span>
                            <span>{item.readTime}</span>
                          </>
                        )}
                        <span className="sm:hidden text-slate-500">
                          · {item.author}
                        </span>
                      </div>
                      <h4 className="font-display font-bold uppercase tracking-wide text-[#0F172A] group-hover:text-[#2563EB] transition-colors truncate">
                        {item.title}
                      </h4>
                    </div>
                  </div>
                </td>

                <td className="py-3.5 px-3 whitespace-nowrap text-xs font-mono text-[#0F172A] font-medium">
                  {displayVersion || <span className="font-sans text-slate-500">Tất cả</span>}
                </td>

                <td className="py-3.5 px-3 whitespace-nowrap hidden sm:table-cell text-xs text-slate-600">
                  {item.author}
                </td>

                <td className="py-3.5 px-3 whitespace-nowrap hidden md:table-cell font-mono text-xs text-slate-600 tabular-nums">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Eye size={12} className="text-slate-400" />
                      {(item.views || 0).toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart size={12} className="text-slate-400" />
                      {(item.likes || 0).toLocaleString()}
                    </span>
                  </div>
                </td>

                <td className="py-3.5 px-3 whitespace-nowrap hidden lg:table-cell text-xs text-slate-600">
                  {isArticle ? 'Bài viết' : isGuide ? 'Guide FM' : providerName || 'Trực tiếp'}
                </td>

                <td className="py-3.5 px-4 text-right whitespace-nowrap">
                  <div className="flex items-center justify-end gap-1.5">
                    {onDonate && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDonate(item);
                        }}
                        className="p-1.5 rounded-md text-[#B45309] hover:bg-amber-100 transition-colors"
                        title="Ủng hộ tác giả"
                      >
                        <Coffee size={14} />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onLike(item);
                      }}
                      className="p-1.5 rounded-md text-slate-500 hover:text-rose-600 transition-colors"
                      title="Yêu thích"
                    >
                      <Heart size={14} />
                    </button>

                    {isAdmin && onDuplicate && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDuplicate(item);
                        }}
                        className="p-1.5 rounded-md text-slate-500 hover:text-[#2563EB] transition-colors"
                        title="Nhân đôi bài viết"
                      >
                        <Copy size={14} />
                      </button>
                    )}

                    {isAdmin && onEdit && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onEdit(item);
                        }}
                        className="p-1.5 rounded-md text-slate-500 hover:text-[#0F172A] transition-colors"
                        title="Chỉnh sửa"
                      >
                        <Edit size={14} />
                      </button>
                    )}

                    {isAdmin && onDelete && item.id && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDelete(item.id!);
                        }}
                        className="p-1.5 rounded-md text-slate-500 hover:text-rose-600 transition-colors"
                        title="Xóa"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}

                    {isArticle || isGuide ? (
                      <span className="text-xs font-semibold text-[#2563EB] inline-flex items-center gap-1 pl-2">
                        Đọc <ArrowRight size={13} />
                      </span>
                    ) : hasDownload ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onDownload) onDownload(item);
                          else onViewDetail(item);
                        }}
                        className="text-xs font-bold text-white bg-[#2563EB] hover:bg-[#1D4ED8] px-3 py-1 rounded-md transition-colors inline-flex items-center gap-1"
                      >
                        <Download size={12} /> Tải về
                      </button>
                    ) : (
                      <span className="text-xs font-semibold text-slate-600 inline-flex items-center gap-1 pl-2">
                        Chi tiết <ArrowRight size={13} />
                      </span>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
