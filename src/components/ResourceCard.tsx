import { useState, memo, type MouseEvent } from 'react';
import { Download, Eye, Heart, Coffee, Edit, ArrowRight, Copy, Trash2, BookOpen } from 'lucide-react';
import { type ResourceItem } from '../types';
import { getProviderName, sanitizeGameVersion } from '../utils';

interface CardProps {
  item: ResourceItem;
  isAdmin?: boolean;
  onEdit?: (item: ResourceItem) => void;
  onDuplicate?: (item: ResourceItem) => void;
  onDelete?: (id: string) => void;
  onViewDetail: (item: ResourceItem) => void;
  onLike: (item: ResourceItem) => void;
  onDonate: (item: ResourceItem) => void;
  onDownload?: (item: ResourceItem) => void;
}

const ResourceCard = memo(function ResourceCard({ 
  item, 
  isAdmin, 
  onEdit, 
  onDuplicate, 
  onDelete, 
  onViewDetail, 
  onLike, 
  onDonate, 
  onDownload 
}: CardProps) {
  const [prevItemId, setPrevItemId] = useState(item.id);
  const [liked, setLiked] = useState(false);

  if (item.id !== prevItemId) {
    setPrevItemId(item.id);
    setLiked(false);
  }

  const handleLikeClick = (e: MouseEvent) => {
    e.stopPropagation();
    if (!liked) {
      setLiked(true);
      onLike(item);
    }
  };

  const handleDonateClick = (e: MouseEvent) => {
    e.stopPropagation();
    onDonate(item);
  };

  const handleDownloadClick = (e: MouseEvent) => {
    e.stopPropagation();
    if (onDownload) {
      onDownload(item);
    } else {
      onViewDetail(item);
    }
  };

  const displayVersion = sanitizeGameVersion(item.version);
  const providerName = getProviderName(item.downloadLink);
  const isArticle = item.category === 'Bài viết';
  const isGuide = item.category === 'Guide';
  const hasDownload = Boolean(item.downloadLink && item.downloadLink.trim() !== '' && item.downloadLink !== '#');

  const formationMatch = (item.title || '').match(/(\d-\d-\d-\d|\d-\d-\d)/);
  const formation = formationMatch ? formationMatch[0] : null;

  return (
    <article
      className={`group relative flex flex-col bg-[#FAFBFC] hover:bg-white rounded-md border border-slate-200/90 hover:border-[#2563EB]/45 shadow-sm transition-colors duration-150 card-optimize overflow-hidden h-full cursor-pointer ${
        item.isHot ? 'border-t-2 border-t-[#D97706]' : ''
      }`}
      onClick={() => onViewDetail(item)}
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#E8EEF5] border-b border-slate-200">
        {isAdmin && (
          <div className="absolute top-2.5 right-11 z-20 flex items-center gap-1">
            {onDuplicate && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onDuplicate(item);
                }}
                className="p-1.5 rounded bg-white/95 hover:bg-[#2563EB] text-slate-700 hover:text-white border border-slate-200 shadow-sm transition-colors"
                title="Nhân đôi bài viết"
              >
                <Copy size={13} />
              </button>
            )}
            {onEdit && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(item);
                }}
                className="p-1.5 rounded bg-white/95 hover:bg-slate-900 text-slate-700 hover:text-white border border-slate-200 shadow-sm transition-colors"
                title="Chỉnh sửa"
              >
                <Edit size={13} />
              </button>
            )}
            {onDelete && item.id && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(item.id!);
                }}
                className="p-1.5 rounded bg-white/95 hover:bg-rose-600 text-slate-700 hover:text-white border border-slate-200 shadow-sm transition-colors"
                title="Xóa bài viết"
              >
                <Trash2 size={13} />
              </button>
            )}
          </div>
        )}

        {/* Favorite Button */}
        <button
          type="button"
          onClick={handleLikeClick}
          className={`absolute top-2.5 right-2.5 z-20 p-1.5 rounded transition-colors border shadow-sm ${
            liked
              ? 'bg-rose-600 text-white border-rose-500'
              : 'bg-white/95 text-slate-600 border-slate-200 hover:text-rose-600'
          }`}
          title={liked ? 'Đã thích' : 'Yêu thích'}
        >
          <Heart size={14} fill={liked ? 'currentColor' : 'none'} />
        </button>

        <img
          src={item.image}
          alt={item.title}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
            const parent = e.currentTarget.parentElement;
            if (parent) {
              parent.classList.add('bg-gradient-to-br', 'from-slate-200', 'to-slate-100');
            }
          }}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      {/* Content Body */}
      <div className="flex flex-col p-5 flex-grow gap-2.5">
        {/* Clean Unboxed Metadata Line */}
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
          <div className="flex items-center gap-1.5 min-w-0 truncate">
            <span className={`font-mono font-bold uppercase tracking-wider text-[11px] ${
              isGuide ? 'text-[#B45309]' : 'text-[#2563EB]'
            }`}>
              {item.category}
            </span>
            {displayVersion && (
              <>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="font-mono text-[11px] text-[#0F172A] font-semibold">{displayVersion}</span>
              </>
            )}
            {formation && (
              <>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="font-mono text-[11px] text-[#2563EB] font-semibold">{formation}</span>
              </>
            )}
          </div>
          {item.isHot && (
            <span className="text-[11px] font-mono font-semibold text-[#B45309] shrink-0">Nổi bật</span>
          )}
        </div>

        {/* Athletic Display Title */}
        <h3 className="text-xl font-display font-bold uppercase tracking-tight text-[#0F172A] group-hover:text-[#2563EB] transition-colors line-clamp-2 leading-[1.15]">
          {item.title}
        </h3>

        {/* Summary or Install Brief */}
        {item.summary ? (
          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
            {item.summary.replace(/<[^>]*>/g, '')}
          </p>
        ) : item.instructions ? (
          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
            {item.instructions.replace(/<[^>]*>/g, '')}
          </p>
        ) : null}

        {/* Meta Stats + Byline */}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-200/80 text-[11px] text-slate-500">
          <div className="flex items-center gap-3 font-mono tabular-nums">
            <span className="flex items-center gap-1" title="Lượt xem">
              <Eye size={12} /> {(item.views || 0).toLocaleString()}
            </span>
            <span className="flex items-center gap-1" title="Yêu thích">
              <Heart size={12} className={liked ? 'text-rose-500' : ''} fill={liked ? 'currentColor' : 'none'} />
              {(item.likes || 0) + (liked ? 1 : 0)}
            </span>
          </div>

          <span className="truncate max-w-[140px] text-slate-600 font-medium">
            {isArticle || isGuide ? (item.readTime || item.author) : (providerName || item.author)}
          </span>
        </div>

        {/* Action Row: Download First + Guide + Donate */}
        <div className="flex items-center gap-2 pt-2">
          <button
            onClick={handleDonateClick}
            type="button"
            className="p-2 rounded-md bg-[#F1F4F8] hover:bg-[#D97706] text-[#B45309] hover:text-white border border-slate-200 text-xs font-semibold transition-colors flex items-center justify-center shrink-0"
            title="Ủng hộ tác giả"
          >
            <Coffee size={14} />
          </button>

          {hasDownload ? (
            <>
              <button
                onClick={handleDownloadClick}
                type="button"
                className="flex-1 bg-[#2563EB] hover:bg-[#1D4ED8] text-white py-2 px-3 rounded-md text-xs font-bold transition-colors flex items-center justify-center gap-1.5 min-w-0"
              >
                <Download size={13} className="shrink-0" />
                <span className="truncate">Tải về {providerName ? `(${providerName})` : ''}</span>
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onViewDetail(item);
                }}
                type="button"
                className="px-3 py-2 rounded-md bg-[#F1F4F8] hover:bg-[#E2E8F0] text-[#0F172A] border border-slate-200 text-xs font-semibold transition-colors shrink-0"
                title="Xem hướng dẫn cài đặt chi tiết"
              >
                Hướng dẫn
              </button>
            </>
          ) : isGuide ? (
            <button
              onClick={() => onViewDetail(item)}
              type="button"
              className="flex-1 bg-[#F1F4F8] hover:bg-[#D97706] text-[#0F172A] hover:text-white border border-slate-200 hover:border-[#D97706] py-2 px-3 rounded-md text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
            >
              <BookOpen size={13} />
              <span>Xem hướng dẫn</span>
            </button>
          ) : isArticle ? (
            <button
              onClick={() => onViewDetail(item)}
              type="button"
              className="flex-1 bg-[#F1F4F8] hover:bg-[#2563EB] text-[#0F172A] hover:text-white border border-slate-200 hover:border-[#2563EB] py-2 px-3 rounded-md text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
            >
              <span>Đọc phân tích</span>
              <ArrowRight size={13} />
            </button>
          ) : (
            <button
              onClick={() => onViewDetail(item)}
              type="button"
              className="flex-1 bg-[#F1F4F8] hover:bg-[#2563EB] text-[#0F172A] hover:text-white border border-slate-200 hover:border-[#2563EB] py-2 px-3 rounded-md text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
            >
              <span>Xem chi tiết</span>
              <ArrowRight size={13} />
            </button>
          )}
        </div>
      </div>
    </article>
  );
});

export default ResourceCard;
