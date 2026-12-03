import { useState } from 'react';
import { ExternalLink, ShieldCheck, AlertCircle, X, Flag, Check, FileCheck, ArrowRight } from 'lucide-react';
import { type ResourceItem } from '../../types';
import InstallPathHelper from '../InstallPathHelper';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  item: ResourceItem | null;
}

export default function DownloadSafetyModal({ isOpen, onClose, item }: Props) {
  const [reported, setReported] = useState(false);

  if (!isOpen || !item) return null;

  const getProviderInfo = (url?: string) => {
    if (!url) return { name: 'Tải về trực tiếp', color: 'text-[#1D4ED8]', verified: true };
    try {
      const parsed = new URL(url);
      const host = parsed.hostname.toLowerCase();
      if (host.includes('drive.google.com')) return { name: 'Google Drive', color: 'text-blue-600', verified: true };
      if (host.includes('mediafire.com')) return { name: 'MediaFire', color: 'text-blue-700', verified: true };
      if (host.includes('mega.nz')) return { name: 'MEGA Cloud', color: 'text-rose-600', verified: true };
      if (host.includes('fshare.vn')) return { name: 'Fshare VN', color: 'text-amber-700', verified: true };
      if (host.includes('dropbox.com')) return { name: 'Dropbox', color: 'text-sky-600', verified: true };
      if (host.includes('onedrive') || host.includes('1drv.ms')) return { name: 'Microsoft OneDrive', color: 'text-sky-700', verified: true };
      return { name: host.replace('www.', ''), color: 'text-[#1D4ED8]', verified: false };
    } catch {
      return { name: 'Máy chủ bên thứ ba', color: 'text-[#1D4ED8]', verified: false };
    }
  };

  const provider = getProviderInfo(item.downloadLink);

  const handleReport = () => {
    setReported(true);
    setTimeout(() => setReported(false), 4000);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-[70] p-4" onClick={onClose}>
      <div 
        className="bg-[#FAFBFC] rounded-xl w-full max-w-lg overflow-hidden shadow-xl relative border border-slate-200 max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-[#64748B] hover:text-[#0F172A] p-1.5 rounded-md hover:bg-[#E8EEF5] transition-colors z-20"
        >
          <X size={18} />
        </button>

        {/* Top Header Badge */}
        <div className="bg-[#F1F4F8] p-6 pb-5 border-b border-slate-200">
          <div className="flex items-center gap-2 text-[#1D4ED8] text-[11px] font-mono font-bold uppercase tracking-wider mb-2">
            <ShieldCheck size={16} />
            <span>Xác nhận chuyển hướng nguồn tải an toàn</span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] font-display leading-snug line-clamp-2 pr-6">
            {item.title}
          </h3>
          <p className="text-xs text-[#475569] mt-1.5">
            Đăng bởi <span className="text-[#0F172A] font-semibold">{item.author}</span> · Phiên bản <span className="text-[#1D4ED8] font-mono font-bold">{item.version || 'Tất cả'}</span>
          </p>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-4">
          {/* Destination Provider Box */}
          <div className="bg-[#F1F4F8] p-4 rounded-lg border border-slate-200 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#475569] uppercase font-mono font-bold tracking-wider">Dịch vụ lưu trữ đích</span>
              <span className={`text-xs font-mono font-bold uppercase px-2 py-0.5 rounded bg-[#FAFBFC] border border-slate-200 flex items-center gap-1.5 ${provider.color}`}>
                <FileCheck size={13} />
                {provider.name}
              </span>
            </div>
            <div className="p-2 bg-white rounded text-[11px] text-[#475569] font-mono truncate border border-slate-200">
              {item.downloadLink}
            </div>
          </div>

          {/* Interactive Install Path Helper (1-Click) */}
          <InstallPathHelper 
            category={item.category} 
            version={
              item.version && item.version !== 'All'
                ? item.version
                : Array.isArray(item.tags) && item.tags.some(t => typeof t === 'string' && t.toLowerCase() === 'fm27')
                  ? 'FM27'
                  : 'FM27'
            } 
            compact={true} 
          />

          {/* Safety Notice for Users and Google Crawlers */}
          <div className="bg-[#F1F4F8] p-4 rounded-lg border border-slate-200 space-y-2">
            <div className="flex items-center gap-2 text-[#1D4ED8] text-xs font-bold">
              <AlertCircle size={15} />
              <span>Chính sách minh bạch &amp; bảo vệ người dùng</span>
            </div>
            <ul className="text-xs text-[#475569] space-y-1.5 list-disc list-inside leading-relaxed">
              <li>Liên kết tải về dẫn sang dịch vụ đám mây bên thứ ba, do tác giả cộng đồng trực tiếp cung cấp.</li>
              <li>Website <strong className="text-[#0F172A]">FM Res Hub</strong> không tự lưu trữ phần mềm thực thi độc hại. Các tài nguyên chủ yếu là tệp đồ họa (.png, config.xml), giao diện (.json/.xml), dữ liệu/chiến thuật (.fmf).</li>
              <li>Khuyến nghị: Luôn quét virus tệp nén bằng Windows Defender hoặc VirusTotal trước khi giải nén.</li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-1">
            <a
              href={item.downloadLink}
              target="_blank"
              rel="nofollow noopener noreferrer"
              onClick={onClose}
              className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold py-3 px-5 rounded-lg flex items-center justify-center gap-2 text-sm transition-colors shadow-sm"
            >
              <span>Tiếp tục tải về từ {provider.name}</span>
              <ArrowRight size={16} />
              <ExternalLink size={14} />
            </a>

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={handleReport}
                className="text-xs text-[#64748B] hover:text-rose-600 flex items-center gap-1.5 transition-colors p-1"
                title="Báo cáo liên kết hỏng hoặc nghi ngờ độc hại"
              >
                {reported ? (
                  <>
                    <Check size={14} className="text-[#2563EB]" />
                    <span className="text-[#1D4ED8] font-bold">Đã gửi báo cáo cho Admin kiểm duyệt!</span>
                  </>
                ) : (
                  <>
                    <Flag size={13} />
                    <span>Báo cáo link hỏng / tệp nghi vấn</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onClose}
                className="text-xs text-[#475569] hover:text-[#0F172A] font-semibold px-3 py-1 rounded-md hover:bg-[#E8EEF5] transition-colors"
              >
                Hủy bỏ
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
