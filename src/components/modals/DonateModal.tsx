import { X, Coffee, ExternalLink, CreditCard, Copy, Check, Edit } from 'lucide-react';
import { useState } from 'react';
import { type ResourceItem } from '../../types';

interface DonateModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: ResourceItem | null;
  isAdmin?: boolean;
  onEdit?: (item: ResourceItem) => void;
}

export default function DonateModal({ isOpen, onClose, item, isAdmin, onEdit }: DonateModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !item) return null;

  // Kiểm tra xem có thông tin nào không
  const hasBank = item.bankName && item.bankAccount;
  const hasLink = item.donateLink && item.donateLink.trim() !== '';

  const bankId = item.bankName?.trim().toUpperCase();
  const accountNo = item.bankAccount?.trim();
  const accountName = encodeURIComponent(item.bankOwner || '');
  const description = encodeURIComponent(`Donate ${item.author}`);
  const qrUrl = `https://img.vietqr.io/image/${bankId}-${accountNo}-compact2.png?amount=0&addInfo=${description}&accountName=${accountName}`;

  const copyAccount = () => {
    if (item.bankAccount) {
      navigator.clipboard.writeText(item.bankAccount);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-[60] p-4" onClick={onClose}>
      <div className="bg-[#FAFBFC] rounded-xl w-full max-w-md overflow-hidden shadow-xl relative border border-slate-200" onClick={(e) => e.stopPropagation()}>
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-[#64748B] hover:text-[#0F172A] z-20 bg-white hover:bg-[#E8EEF5] p-1.5 rounded-md border border-slate-200 transition-colors"
        >
          <X size={18} />
        </button>
        
        {/* Header */}
        <div className="bg-[#F1F4F8] border-b border-slate-200 p-6 text-center relative">
          <div className="w-12 h-12 bg-amber-50 rounded-lg flex items-center justify-center mx-auto mb-3 border border-amber-200 text-[#D97706]">
            <Coffee size={24} />
          </div>
          <h2 className="text-xl font-bold text-[#0F172A] mb-1 font-display">Mời tác giả ly cà phê</h2>
          <p className="text-[#475569] text-xs font-medium">Ủng hộ công sức sáng tạo của <strong className="text-[#0F172A]">{item.author}</strong></p>
        </div>

        <div className="p-6 text-center space-y-5 max-h-[65vh] overflow-y-auto">
          
          {/* TRƯỜNG HỢP 1: Có thông tin ngân hàng -> Hiện QR */}
          {hasBank && (
            <>
              <div className="bg-white p-3 inline-block rounded-xl shadow-sm border border-slate-200">
                <div className="w-44 h-44 flex items-center justify-center mx-auto">
                   <img src={qrUrl} alt="QR Code Donate" referrerPolicy="no-referrer" className="w-full h-full object-contain rounded" />
                </div>
              </div>
              <p className="text-xs text-[#475569] font-medium">Mở ứng dụng ngân hàng hoặc ví điện tử để quét mã QR</p>

              <div className="space-y-2.5 text-sm text-left">
                <div className="bg-[#F1F4F8] p-3 rounded-lg flex items-center justify-between border border-slate-200">
                  <span className="text-xs font-mono font-bold text-[#64748B] uppercase tracking-wider">Ngân hàng</span>
                  <span className="font-bold text-[#0F172A]">{item.bankName}</span>
                </div>
                <div className="bg-[#F1F4F8] p-3 rounded-lg flex items-center justify-between border border-slate-200">
                  <span className="text-xs font-mono font-bold text-[#64748B] uppercase tracking-wider">Số tài khoản</span>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#1D4ED8] text-base tracking-wider font-mono tabular-nums">{item.bankAccount}</span>
                    <button 
                      onClick={copyAccount} 
                      className="text-[#64748B] hover:text-[#0F172A] p-1 rounded hover:bg-[#E8EEF5] transition-colors"
                      title="Sao chép số tài khoản"
                    >
                      {copied ? <Check size={14} className="text-[#2563EB]" /> : <Copy size={14} />}
                    </button>
                  </div>
                </div>
                {item.bankOwner && (
                  <div className="bg-[#F1F4F8] p-3 rounded-lg flex items-center justify-between border border-slate-200">
                    <span className="text-xs font-mono font-bold text-[#64748B] uppercase tracking-wider">Chủ tài khoản</span>
                    <span className="font-bold text-[#0F172A]">{item.bankOwner}</span>
                  </div>
                )}
              </div>
            </>
          )}

          {/* TRƯỜNG HỢP 2: Có Link Donate */}
          {hasLink && (
            <div className={`${hasBank ? 'pt-5 border-t border-slate-200' : ''}`}>
              {hasBank && <p className="text-[#64748B] text-xs mb-3 font-mono uppercase tracking-wider">Hoặc ủng hộ qua cổng quyên góp</p>}
              
              <a 
                href={item.donateLink} 
                target="_blank" 
                rel="noreferrer"
                className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2 text-xs shadow-sm"
              >
                <ExternalLink size={15} />
                <span>Mở trang Donate của tác giả</span>
              </a>
            </div>
          )}

          {/* TRƯỜNG HỢP 3: Không có gì cả */}
          {!hasBank && !hasLink && (
            <div className="text-[#475569] py-6">
              <CreditCard size={40} className="mx-auto mb-2 text-[#64748B]" />
              <p className="text-sm">Tác giả chưa cập nhật thông tin Donate cho tài nguyên này.</p>
            </div>
          )}

          {isAdmin && onEdit && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onEdit(item);
              }}
              className="w-full bg-[#D97706] hover:bg-[#B45309] text-white font-bold py-2.5 rounded-lg transition-colors text-xs flex items-center justify-center gap-1.5 shadow-sm"
            >
              <Edit size={14} />
              <span>Chỉnh sửa thông tin Donate (Admin)</span>
            </button>
          )}

          <button
            onClick={onClose}
            className="w-full bg-[#F1F4F8] hover:bg-[#E8EEF5] text-[#0F172A] font-semibold py-2.5 rounded-lg transition-colors text-xs uppercase tracking-wider border border-slate-200"
          >
            Đóng cửa sổ
          </button>
        </div>
      </div>
    </div>
  );
}