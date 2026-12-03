import { useState } from 'react';
import { X, Save, Edit, Plus, Copy, Coffee, ExternalLink, QrCode } from 'lucide-react';
import { CATEGORIES, type ResourceItem, type GameVersion, type Category } from '../../types';
import RichTextEditor from '../RichTextEditor';

const initialFormState: ResourceItem = {
  title: '', category: 'Bài viết', tags: [], version: 'FM26', author: '', image: '', downloadLink: '', 
  summary: '', readTime: '', sourceUrl: '', description: '', 
  instructions: '', views: 0, likes: 0, date: new Date().toISOString().split('T')[0],
  donateLink: '', bankName: '', bankAccount: '', bankOwner: ''
};

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: ResourceItem | null;
  onSave: (data: ResourceItem) => void;
  onDuplicate?: (item: ResourceItem) => void;
}

export default function AdminModal({ isOpen, onClose, initialData, onSave, onDuplicate }: AdminModalProps) {
  const [prevData, setPrevData] = useState<{ isOpen: boolean; initialData?: ResourceItem | null }>({ isOpen, initialData });
  const [formData, setFormData] = useState<ResourceItem>(() => (
    initialData ? { ...initialData, tags: initialData.tags || [] } : initialFormState
  ));

  const determineType = (item?: ResourceItem | null): 'article' | 'guide' | 'resource' => {
    if (!item) return 'article';
    if (item.category === 'Bài viết') return 'article';
    if (item.category === 'Guide') return 'guide';
    return 'resource';
  };

  const [contentType, setContentType] = useState<'article' | 'guide' | 'resource'>(() => determineType(initialData));

  if (prevData.isOpen !== isOpen || prevData.initialData !== initialData) {
    setPrevData({ isOpen, initialData });
    const nextType = determineType(initialData);
    setContentType(nextType);
    if (initialData) {
      setFormData({ ...initialData, tags: initialData.tags || [] });
    } else {
      setFormData({
        ...initialFormState,
        category: 'Bài viết',
        date: new Date().toISOString().split('T')[0]
      });
    }
  }

  const handleContentTypeChange = (type: 'article' | 'guide' | 'resource') => {
    setContentType(type);
    if (type === 'article') {
      setFormData(prev => ({ ...prev, category: 'Bài viết' }));
    } else if (type === 'guide') {
      setFormData(prev => ({ ...prev, category: 'Guide' }));
    } else {
      setFormData(prev => ({ ...prev, category: prev.category === 'Bài viết' || prev.category === 'Guide' ? 'Face' : prev.category }));
    }
  };

  const toggleTag = (tag: string) => {
    const currentTags = formData.tags || [];
    if (currentTags.includes(tag)) {
      setFormData({ ...formData, tags: currentTags.filter(t => t !== tag) });
    } else {
      setFormData({ ...formData, tags: [...currentTags, tag] });
    }
  };

  if (!isOpen) return null;

  const isArticle = contentType === 'article' || formData.category === 'Bài viết';
  const isGuide = contentType === 'guide' || formData.category === 'Guide';

  const articleTagSuggestions = [
    'FM27', 'FM26', 'Tin tức FM', 'Cập nhật Patch', 'Wonderkids', 'Đánh giá & Review', 
    'Phân tích chiến thuật', 'Chuyển nhượng', 'Bản quyền', 'Kinh nghiệm chơi'
  ];

  return (
    <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-[#FAFBFC] rounded-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-xl border border-slate-200" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="p-5 border-b border-slate-200 flex justify-between items-center sticky top-0 bg-[#FAFBFC] z-20">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-[#0F172A] flex items-center gap-2 font-display">
              {initialData ? <Edit size={18} className="text-[#2563EB]" /> : <Plus size={18} className="text-[#2563EB]" />}
              {initialData ? 'Chỉnh sửa nội dung' : 'Đăng tải bài viết & nội dung mới'}
            </h2>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-[#E8EEF5] rounded-md text-[#64748B] hover:text-[#0F172A] transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* Content Type Selector Header */}
        <div className="bg-[#F1F4F8] p-4 border-b border-slate-200 flex flex-wrap gap-2.5 items-center justify-between">
          <span className="text-xs font-mono font-bold text-[#475569] uppercase tracking-wider">Chọn loại nội dung:</span>
          <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-slate-200">
            <button
              type="button"
              onClick={() => handleContentTypeChange('article')}
              className={`px-3 py-1.5 rounded text-xs font-bold transition-colors ${
                contentType === 'article'
                  ? 'bg-[#2563EB] text-white'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              Bài viết & Tin tức FM
            </button>
            <button
              type="button"
              onClick={() => handleContentTypeChange('guide')}
              className={`px-3 py-1.5 rounded text-xs font-bold transition-colors ${
                contentType === 'guide'
                  ? 'bg-[#2563EB] text-white'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              Guide cẩm nang
            </button>
            <button
              type="button"
              onClick={() => handleContentTypeChange('resource')}
              className={`px-3 py-1.5 rounded text-xs font-bold transition-colors ${
                contentType === 'resource'
                  ? 'bg-[#2563EB] text-white'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              Tài nguyên Mod / File
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#475569] mb-1.5 uppercase tracking-wider">
                  {isArticle ? 'Tiêu đề bài viết' : isGuide ? 'Tiêu đề Guide' : 'Tiêu đề tài nguyên'}
                </label>
                <input 
                  type="text" 
                  value={formData.title} 
                  onChange={e => setFormData({ ...formData, title: e.target.value })} 
                  className="w-full bg-white border border-slate-300 rounded-lg p-2.5 text-xs text-[#0F172A] focus:border-[#2563EB] focus:outline-none placeholder:text-slate-400" 
                  placeholder={isArticle ? 'Ví dụ: Phân tích Match Engine FM26...' : 'Tiêu đề...'} 
                />
              </div>

              {/* Tóm tắt mở đầu */}
              <div>
                <label className="block text-xs font-bold text-[#475569] mb-1.5 uppercase tracking-wider">
                  Tóm tắt mở đầu (Sapo bài viết)
                </label>
                <textarea 
                  value={formData.summary || ''} 
                  onChange={e => setFormData({ ...formData, summary: e.target.value })} 
                  rows={3}
                  className="w-full bg-white border border-slate-300 rounded-lg p-2.5 text-xs text-[#0F172A] focus:border-[#2563EB] focus:outline-none placeholder:text-slate-400" 
                  placeholder="2-3 câu giới thiệu ngắn gọn nổi bật nội dung chính..." 
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#475569] mb-1.5 uppercase tracking-wider">Danh mục</label>
                  <select 
                    value={formData.category} 
                    onChange={e => {
                      const newCat = e.target.value as Category;
                      setFormData({ ...formData, category: newCat });
                      if (newCat === 'Bài viết') setContentType('article');
                      else if (newCat === 'Guide') setContentType('guide');
                      else setContentType('resource');
                    }} 
                    className="w-full bg-white border border-slate-300 rounded-lg p-2.5 text-xs text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
                  >
                    {CATEGORIES.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#475569] mb-1.5 uppercase tracking-wider">Phiên bản FM</label>
                  <select 
                    value={formData.version} 
                    onChange={e => setFormData({ ...formData, version: e.target.value as GameVersion })} 
                    className="w-full bg-white border border-slate-300 rounded-lg p-2.5 text-xs text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
                  >
                    <option value="All">Tất cả phiên bản</option>
                    <option value="FM27">FM27</option>
                    <option value="FM26">FM26</option>
                    <option value="FM24">FM24</option>
                    <option value="FM23">FM23</option>
                    <option value="FM Cũ hơn">FM Cũ hơn</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#475569] mb-1.5 uppercase tracking-wider">Tác giả</label>
                  <input 
                    type="text" 
                    value={formData.author} 
                    onChange={e => setFormData({ ...formData, author: e.target.value })} 
                    className="w-full bg-white border border-slate-300 rounded-lg p-2.5 text-xs text-[#0F172A] focus:border-[#2563EB] focus:outline-none placeholder:text-slate-400" 
                    placeholder="Nguyễn Tấn..." 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#475569] mb-1.5 uppercase tracking-wider">Thời lượng đọc</label>
                  <input 
                    type="text" 
                    value={formData.readTime || ''} 
                    onChange={e => setFormData({ ...formData, readTime: e.target.value })} 
                    className="w-full bg-white border border-slate-300 rounded-lg p-2.5 text-xs text-[#0F172A] focus:border-[#2563EB] focus:outline-none placeholder:text-slate-400" 
                    placeholder="Ví dụ: 5 phút đọc" 
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#475569] mb-1.5 uppercase tracking-wider">Link ảnh bìa (Cover Image)</label>
                <input 
                  type="text" 
                  value={formData.image} 
                  onChange={e => setFormData({ ...formData, image: e.target.value })} 
                  className="w-full bg-white border border-slate-300 rounded-lg p-2.5 text-xs text-[#0F172A] focus:border-[#2563EB] focus:outline-none placeholder:text-slate-400" 
                  placeholder="https://..." 
                />
              </div>

              {/* Download link */}
              <div>
                <label className="block text-xs font-bold text-[#475569] mb-1.5 uppercase tracking-wider">
                  Link tải file đính kèm {isArticle && <span className="text-[#64748B] font-normal lowercase">(tùy chọn)</span>}
                </label>
                <input 
                  type="text" 
                  value={formData.downloadLink || ''} 
                  onChange={e => setFormData({ ...formData, downloadLink: e.target.value })} 
                  className="w-full bg-white border border-slate-300 rounded-lg p-2.5 text-xs text-[#0F172A] focus:border-[#2563EB] focus:outline-none placeholder:text-slate-400" 
                  placeholder="https://drive.google.com/... hoặc Mediafire..." 
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#475569] mb-1.5 uppercase tracking-wider">Gợi ý thẻ Tags</label>
                <div className="flex flex-wrap gap-1.5">
                  {articleTagSuggestions.map(tag => {
                    const isSelected = (formData.tags || []).includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => toggleTag(tag)}
                        className={`text-[11px] px-2.5 py-1 rounded-lg transition-colors border ${
                          isSelected
                            ? 'bg-[#2563EB] text-white font-bold shadow-sm border-[#2563EB]'
                            : 'bg-[#F1F4F8] text-[#475569] hover:text-[#0F172A] border-slate-200'
                        }`}
                      >
                        +{tag}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="flex items-center gap-2.5 p-2.5 rounded-lg bg-[#F1F4F8] border border-slate-200 cursor-pointer hover:border-[#2563EB]/50 transition-colors">
                <input
                  type="checkbox"
                  checked={Boolean(formData.isStarterPack)}
                  onChange={e => setFormData({
                    ...formData,
                    isStarterPack: e.target.checked,
                    starterOrder: e.target.checked ? (formData.starterOrder ?? 99) : null,
                  })}
                  className="w-4 h-4 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
                />
                <span className="text-xs font-semibold text-[#0F172A]">
                  Ghim vào Gói Mod Thiết Yếu (Starter Pack đầu trang)
                </span>
              </label>
            </div>
          </div>

          {/* Rich Content Editor */}
          <div>
            <label className="block text-xs font-bold text-[#475569] mb-1.5 uppercase tracking-wider">
              Nội dung chi tiết bài viết (Rich Text Editor)
            </label>
            <RichTextEditor 
              value={formData.description || ''} 
              onChange={val => setFormData({ ...formData, description: val })} 
            />
          </div>

          {/* Instructions */}
          <div>
            <label className="block text-xs font-bold text-[#475569] mb-1.5 uppercase tracking-wider">Ghi chú & Hướng dẫn cài đặt</label>
            <textarea 
              value={formData.instructions || ''} 
              onChange={e => setFormData({ ...formData, instructions: e.target.value })} 
              rows={3} 
              className="w-full bg-white border border-slate-300 rounded-lg p-2.5 text-xs text-[#0F172A] focus:border-[#2563EB] focus:outline-none placeholder:text-slate-400" 
              placeholder="Ghi chú nguồn bài viết hoặc đường dẫn cài đặt..." 
            />
          </div>

          {/* Section: Thông tin Donate & Ủng hộ tác giả */}
          <div className="bg-[#F1F4F8] p-4 sm:p-5 rounded-xl border border-amber-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-amber-50 text-[#D97706] border border-amber-200">
                  <Coffee size={16} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider flex items-center gap-1.5">
                    <span>Thông tin Donate & Ủng hộ tác giả</span>
                    <span className="text-[10px] text-[#B45309] bg-amber-50 border border-amber-200 px-2 py-0.5 rounded font-medium">VietQR tự động</span>
                  </h4>
                  <p className="text-[11px] text-[#475569]">Hiển thị mã QR ngân hàng hoặc link donate khi người xem bấm nút "Ủng hộ tác giả"</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {/* Tên ngân hàng */}
              <div>
                <label className="block text-xs font-bold text-[#475569] mb-1.5 uppercase tracking-wider">
                  Ngân hàng / Ví điện tử
                </label>
                <input 
                  type="text" 
                  value={formData.bankName || ''} 
                  onChange={e => setFormData({ ...formData, bankName: e.target.value })} 
                  className="w-full bg-white border border-slate-300 rounded-lg p-2.5 text-xs text-[#0F172A] focus:border-[#D97706] focus:outline-none placeholder:text-slate-400" 
                  placeholder="MBBank, VCB, Techcombank..." 
                />
                {/* Gợi ý ngân hàng nhanh */}
                <div className="flex flex-wrap gap-1 mt-1.5">
                  {['MBBank', 'Vietcombank', 'Techcombank', 'VPBank', 'BIDV', 'TPBank', 'ACB', 'MoMo'].map(b => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setFormData({ ...formData, bankName: b })}
                      className={`text-[10px] px-2 py-0.5 rounded-md transition-colors border ${
                        formData.bankName?.toUpperCase() === b.toUpperCase()
                          ? 'bg-amber-50 text-[#B45309] border-[#D97706] font-bold'
                          : 'bg-white text-[#475569] hover:text-[#0F172A] border-slate-200'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              {/* Số tài khoản */}
              <div>
                <label className="block text-xs font-bold text-[#475569] mb-1.5 uppercase tracking-wider">
                  Số tài khoản (STK)
                </label>
                <input 
                  type="text" 
                  value={formData.bankAccount || ''} 
                  onChange={e => setFormData({ ...formData, bankAccount: e.target.value })} 
                  className="w-full bg-white border border-slate-300 rounded-lg p-2.5 text-xs text-[#0F172A] focus:border-[#D97706] focus:outline-none placeholder:text-slate-400 font-mono tracking-wider" 
                  placeholder="Ví dụ: 0987654321..." 
                />
                <span className="text-[10px] text-[#64748B] mt-1 block">Dùng để tạo mã quét VietQR chuẩn</span>
              </div>

              {/* Chủ tài khoản */}
              <div>
                <label className="block text-xs font-bold text-[#475569] mb-1.5 uppercase tracking-wider">
                  Tên chủ tài khoản
                </label>
                <input 
                  type="text" 
                  value={formData.bankOwner || ''} 
                  onChange={e => setFormData({ ...formData, bankOwner: e.target.value })} 
                  className="w-full bg-white border border-slate-300 rounded-lg p-2.5 text-xs text-[#0F172A] focus:border-[#D97706] focus:outline-none placeholder:text-slate-400 uppercase" 
                  placeholder="Ví dụ: NGUYEN VAN A..." 
                />
                <span className="text-[10px] text-[#64748B] mt-1 block">Họ tên in trên thẻ / app ngân hàng</span>
              </div>
            </div>

            {/* Link cổng quyên góp */}
            <div>
              <label className="block text-xs font-bold text-[#475569] mb-1.5 uppercase tracking-wider">
                Link cổng Donate trực tuyến khác (tùy chọn)
              </label>
              <div className="relative">
                <input 
                  type="text" 
                  value={formData.donateLink || ''} 
                  onChange={e => setFormData({ ...formData, donateLink: e.target.value })} 
                  className="w-full bg-white border border-slate-300 rounded-lg p-2.5 pl-8 text-xs text-[#0F172A] focus:border-[#D97706] focus:outline-none placeholder:text-slate-400" 
                  placeholder="https://playerduo.net/... hoặc https://buymeacoffee.com/..." 
                />
                <ExternalLink size={13} className="absolute left-2.5 top-3 text-[#64748B] pointer-events-none" />
              </div>
            </div>

            {/* Live VietQR Preview Card */}
            {formData.bankName && formData.bankAccount && (
              <div className="pt-2 flex items-center gap-3.5 bg-amber-50 p-3 rounded-xl border border-amber-200">
                <div className="w-16 h-16 bg-white p-1 rounded-lg shrink-0 overflow-hidden shadow-sm border border-slate-200 flex items-center justify-center">
                  <img 
                    src={`https://img.vietqr.io/image/${formData.bankName.trim().toUpperCase()}-${formData.bankAccount.trim()}-compact2.png?amount=0&addInfo=${encodeURIComponent(`Donate ${formData.author || 'tac gia'}`)}&accountName=${encodeURIComponent(formData.bankOwner || '')}`}
                    alt="VietQR Preview"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="text-xs space-y-0.5">
                  <p className="font-bold text-[#0F172A] flex items-center gap-1.5">
                    <QrCode size={13} className="text-[#D97706]" />
                    <span>Mã VietQR đã sẵn sàng</span>
                  </p>
                  <p className="text-[11px] text-[#334155] font-mono">
                    {formData.bankName.toUpperCase()} · STK: <span className="font-bold text-[#0F172A]">{formData.bankAccount}</span>
                  </p>
                  {formData.bankOwner && (
                    <p className="text-[10px] text-[#B45309] font-semibold uppercase">
                      Chủ TK: {formData.bankOwner}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer actions */}
        <div className="p-5 border-t border-slate-200 flex items-center justify-between gap-3 sticky bottom-0 bg-[#FAFBFC] z-20">
          {initialData && onDuplicate ? (
            <button 
              type="button"
              onClick={() => {
                onDuplicate(formData);
                onClose();
              }} 
              className="bg-[#F1F4F8] hover:bg-[#E8EEF5] text-[#1D4ED8] border border-blue-200 font-bold text-xs px-4 py-2 rounded-lg flex items-center gap-1.5 transition-colors"
              title="Nhân đôi bài viết này thành bản sao mới"
            >
              <Copy size={14} /> <span>Nhân đôi bài này</span>
            </button>
          ) : <div />}

          <div className="flex items-center gap-3">
            <button 
              type="button"
              onClick={onClose} 
              className="px-4 py-2 rounded-lg text-xs font-semibold text-[#475569] hover:text-[#0F172A] bg-[#F1F4F8] hover:bg-[#E8EEF5] border border-slate-200 transition-colors"
            >
              Hủy bỏ
            </button>
            <button 
              type="button"
              onClick={() => {
                onSave(formData);
                onClose();
              }} 
              className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs px-5 py-2 rounded-lg flex items-center gap-1.5 transition-colors shadow-sm"
            >
              <Save size={14} /> <span>Lưu nội dung</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
