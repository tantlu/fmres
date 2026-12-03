import { useState } from 'react';
import { ArrowLeft, Coffee, Download, Eye, Heart, Calendar, Clock, Share2, Check, FileText, Copy, Edit } from 'lucide-react';
import { type ResourceItem, type CustomItemInstallGuide } from '../../types';
import DownloadSafetyModal from './DownloadSafetyModal';
import InstallPathHelper from '../InstallPathHelper';
import { getProviderName, sanitizeGameVersion } from '../../utils';

interface DetailPageProps {
  item: ResourceItem | null;
  isAdmin?: boolean;
  onClose: () => void;
  onDonate: () => void;
  onDuplicate?: (item: ResourceItem) => void;
  onEdit?: (item: ResourceItem) => void;
  onSaveCustomGuide?: (targetItem: ResourceItem, customGuide: CustomItemInstallGuide) => Promise<void> | void;
}

export default function DetailPage({
  item,
  isAdmin,
  onClose,
  onDonate,
  onDuplicate,
  onEdit
}: DetailPageProps) {
  const [showSafetyModal, setShowSafetyModal] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [liked, setLiked] = useState(false);

  if (!item) return null;

  const displayVersion = sanitizeGameVersion(item.version);
  const effectiveVersion =
    displayVersion && displayVersion !== 'All'
      ? displayVersion
      : Array.isArray(item.tags) && item.tags.some(t => typeof t === 'string' && t.toLowerCase() === 'fm27')
        ? 'FM27'
        : 'FM27';
  const hasDownload = Boolean(item.downloadLink && item.downloadLink.trim() !== '' && item.downloadLink !== '#');
  const providerName = getProviderName(item.downloadLink);
  const isArticle = item.category === 'Bài viết';

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#F1F4F8] text-[#0F172A] overflow-y-auto">
      {/* Stadium Top Bar */}
      <nav className="sticky top-0 z-30 bg-[#FAFBFC] border-b border-slate-200 px-4 sm:px-8 h-14 flex items-center justify-between">
        <button
          type="button"
          onClick={onClose}
          className="flex items-center gap-2 text-[#475569] hover:text-[#0F172A] transition-colors text-xs font-semibold py-1.5 px-3 rounded-lg border border-slate-200 bg-[#F1F4F8] hover:bg-[#E8EEF5]"
        >
          <ArrowLeft size={15} className="text-[#2563EB]" />
          <span>Quay lại</span>
        </button>

        <div className="flex items-center gap-2">
          {isAdmin && onDuplicate && (
            <button
              type="button"
              onClick={() => onDuplicate(item)}
              className="flex items-center gap-1.5 text-xs text-[#1D4ED8] hover:text-white px-2.5 py-1.5 rounded-lg border border-blue-200 bg-blue-50 hover:bg-[#2563EB] transition-colors font-semibold"
              title="Nhân đôi bài viết"
            >
              <Copy size={13} />
              <span className="hidden sm:inline">Nhân đôi</span>
            </button>
          )}

          {isAdmin && onEdit && (
            <button
              type="button"
              onClick={() => onEdit(item)}
              className="flex items-center gap-1.5 text-xs text-[#475569] hover:text-[#0F172A] px-2.5 py-1.5 rounded-lg border border-slate-200 bg-[#F1F4F8] hover:bg-[#E8EEF5] transition-colors font-medium"
              title="Chỉnh sửa"
            >
              <Edit size={13} />
              <span className="hidden sm:inline">Chỉnh sửa</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleShare}
            className="flex items-center gap-1.5 text-xs text-[#475569] hover:text-[#0F172A] px-2.5 py-1.5 rounded-lg border border-slate-200 bg-[#F1F4F8] hover:bg-[#E8EEF5] transition-colors"
            title="Sao chép liên kết"
          >
            {isCopied ? <Check size={13} className="text-[#2563EB]" /> : <Share2 size={13} />}
            <span className="hidden sm:inline">{isCopied ? 'Đã sao chép' : 'Chia sẻ'}</span>
          </button>

          <button
            type="button"
            onClick={() => setLiked(!liked)}
            className={`flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-lg border transition-colors ${
              liked
                ? 'bg-rose-50 text-rose-700 border-rose-200'
                : 'text-[#475569] hover:text-[#0F172A] border-slate-200 bg-[#F1F4F8] hover:bg-[#E8EEF5]'
            }`}
          >
            <Heart size={13} fill={liked ? 'currentColor' : 'none'} />
            <span className="hidden sm:inline">{liked ? 'Đã thích' : 'Yêu thích'}</span>
          </button>

          <button
            type="button"
            onClick={onDonate}
            className="flex items-center gap-1.5 text-xs text-[#B45309] hover:bg-[#D97706] hover:text-white px-2.5 py-1.5 rounded-lg border border-amber-200 bg-amber-50 transition-colors font-semibold"
          >
            <Coffee size={13} />
            <span className="hidden sm:inline">Ủng hộ</span>
          </button>

          {hasDownload && (
            <button
              type="button"
              onClick={() => setShowSafetyModal(true)}
              className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors shadow-sm"
            >
              <Download size={13} />
              <span>Tải về</span>
            </button>
          )}
        </div>
      </nav>

      {/* Main Content Container */}
      <main className="container mx-auto px-4 sm:px-6 py-8 md:py-12 max-w-3xl">
        <article className="space-y-6">

          {/* Metadata Kicker & Title */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs text-[#475569]">
              <span className="text-[#1D4ED8] font-bold uppercase tracking-wider">{item.category}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="font-mono font-semibold text-[#0F172A]">{displayVersion || 'Tất cả phiên bản'}</span>
              {item.readTime && (
                <>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock size={12} /> {item.readTime}
                  </span>
                </>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl font-display font-extrabold uppercase text-[#0F172A] tracking-wide leading-[1.12]">
              {item.title}
            </h1>

            {item.summary && (
              <p className="text-[#475569] text-base leading-relaxed font-normal">
                {item.summary}
              </p>
            )}

            {/* Clean Hairline Byline */}
            <div className="flex items-center justify-between py-3.5 border-y border-slate-200 text-xs text-[#475569]">
              <div>
                <div className="font-semibold text-[#0F172A]">{item.author}</div>
                <div className="text-[11px] text-[#64748B]">FMVN Resource Hub</div>
              </div>

              <div className="flex items-center gap-4 font-mono tabular-nums">
                <span className="flex items-center gap-1.5">
                  <Calendar size={13} className="text-[#64748B]" /> {item.date}
                </span>
                {item.views !== undefined && item.views > 0 && (
                  <span className="flex items-center gap-1.5">
                    <Eye size={13} className="text-[#64748B]" /> {item.views.toLocaleString()}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Lead Media Frame */}
          {item.image && (
            <figure>
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-[#FAFBFC] aspect-[16/9] shadow-sm">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <figcaption className="text-xs text-[#64748B] mt-2">
                Minh họa: {item.category} · {item.title}
              </figcaption>
            </figure>
          )}

          {/* Quick Download Banner right below image for Mods / Packs */}
          {hasDownload && (
            <div className="p-4 sm:p-5 rounded-xl bg-[#FAFBFC] border border-blue-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8]">
                  Sẵn sàng tải xuống · {displayVersion || 'Đa phiên bản'}
                </div>
                <div className="font-display font-bold uppercase tracking-wide text-[#0F172A] text-lg mt-0.5">
                  Tải gói {item.category} ({providerName})
                </div>
                <p className="text-xs text-[#475569] mt-0.5">
                  Đã kiểm duyệt an toàn. Kèm sẵn đường dẫn thư mục cài đặt tự động bên dưới.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowSafetyModal(true)}
                className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-5 py-2.5 rounded-lg text-xs font-bold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 shadow-sm"
              >
                <Download size={15} />
                <span>Tải về ngay</span>
              </button>
            </div>
          )}

          {/* Description / Details */}
          <div className="pt-2 bg-[#FAFBFC] p-5 sm:p-7 rounded-xl border border-slate-200 shadow-sm">
            {item.description ? (
              <div
                className="prose prose-slate max-w-none text-[#334155] text-[15px] sm:text-base leading-[1.75] space-y-4 [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:font-display [&>h2]:uppercase [&>h2]:tracking-wide [&>h2]:text-[#0F172A] [&>h2]:pt-6 [&>h2]:border-t [&>h2]:border-slate-200 [&>h3]:text-lg [&>h3]:font-bold [&>h3]:text-[#0F172A] [&>blockquote]:border-y [&>blockquote]:border-slate-200 [&>blockquote]:border-l-0 [&>blockquote]:py-4 [&>blockquote]:my-5 [&>blockquote]:text-lg [&>blockquote]:text-[#0F172A] [&>ul]:list-disc [&>ul]:pl-5 [&>ol]:list-decimal [&>ol]:pl-5 [&>p>strong]:text-[#0F172A] [&_a]:text-[#2563EB] [&_a]:underline"
                dangerouslySetInnerHTML={{ __html: item.description }}
              />
            ) : (
              <p className="text-[#64748B] italic">Đang cập nhật nội dung chi tiết...</p>
            )}
          </div>

          {/* Notes & Instructions */}
          {item.instructions && (
            <div className="p-5 rounded-xl bg-[#FAFBFC] border border-slate-200 text-xs text-[#334155] space-y-3 shadow-sm">
              <div className="font-display font-bold uppercase tracking-wide text-[#1D4ED8] text-base flex items-center gap-2">
                <FileText size={16} />
                <span>Ghi chú &amp; Hướng dẫn cài đặt</span>
              </div>
              {/<[a-z][\s\S]*>/i.test(item.instructions) ? (
                <div
                  className="prose prose-slate max-w-none text-xs sm:text-sm text-[#334155] leading-relaxed [&>p]:mb-2 [&>ol]:list-decimal [&>ol]:pl-5 [&>ul]:list-disc [&>ul]:pl-5 [&_code]:bg-[#F1F4F8] [&_code]:text-[#1D4ED8] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:font-mono [&_code]:border [&_code]:border-slate-200"
                  dangerouslySetInnerHTML={{ __html: item.instructions }}
                />
              ) : (
                <p className="whitespace-pre-line leading-relaxed text-[#334155] text-xs sm:text-sm">
                  {item.instructions}
                </p>
              )}
            </div>
          )}

          {/* Install Path Helper for Mods/Tactics/Guides */}
          {!isArticle && (
            <div>
              <InstallPathHelper
                category={item.category}
                version={effectiveVersion}
                allowCategorySwitch={item.category === 'Guide' || item.category === 'FM Version'}
              />
            </div>
          )}

          {/* Tags */}
          {item.tags && item.tags.length > 0 && (
            <div className="pt-5 border-t border-slate-200 flex items-center gap-2 flex-wrap text-xs text-[#475569]">
              <span className="font-semibold text-[#0F172A]">Từ khóa:</span>
              {item.tags.map((tag, idx) => (
                <span key={tag} className="inline-flex items-center gap-2">
                  <span>{tag}</span>
                  {idx < item.tags!.length - 1 && <span aria-hidden="true" className="text-slate-300">·</span>}
                </span>
              ))}
            </div>
          )}

          {/* Support Author Strip */}
          <div className="p-5 rounded-xl bg-[#FAFBFC] border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-8 shadow-sm">
            <div>
              <div className="font-semibold text-[#0F172A] text-sm">Ủng hộ tác giả {item.author}</div>
              <div className="text-xs text-[#475569] mt-0.5">
                Mời tác giả một tách cà phê để duy trì các bản Việt Hóa, Tactics và tài nguyên miễn phí cho cộng đồng.
              </div>
            </div>
            <button
              type="button"
              onClick={onDonate}
              className="bg-[#D97706] hover:bg-[#B45309] text-white px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 whitespace-nowrap shadow-sm"
            >
              <Coffee size={14} />
              <span>Ủng hộ tác giả</span>
            </button>
          </div>

          <div className="text-center pt-6">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#475569] hover:text-[#0F172A] px-4 py-2 rounded-lg border border-slate-200 bg-[#FAFBFC] hover:bg-[#E8EEF5] transition-colors"
            >
              <ArrowLeft size={14} />
              <span>Quay lại trang chủ</span>
            </button>
          </div>

        </article>
      </main>

      {showSafetyModal && (
        <DownloadSafetyModal
          isOpen={showSafetyModal}
          onClose={() => setShowSafetyModal(false)}
          item={item}
        />
      )}
    </div>
  );
}
