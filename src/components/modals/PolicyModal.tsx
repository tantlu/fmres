import { X, ShieldAlert, FileText, CheckCircle2, Lock, Mail } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: 'disclaimer' | 'safety' | 'privacy' | 'dmca';
}

export default function PolicyModal({ isOpen, onClose }: Props) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-[80] p-4" onClick={onClose}>
      <div 
        className="bg-[#FAFBFC] rounded-xl w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-xl relative border border-slate-200"
        onClick={e => e.stopPropagation()}
      >
        {/* Sticky Header */}
        <div className="p-5 sm:p-6 border-b border-slate-200 flex justify-between items-center sticky top-0 bg-[#FAFBFC] z-10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-lg text-[#2563EB] border border-blue-200">
              <ShieldAlert size={18} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#0F172A] font-display">Chính Sách & Tuyên Bố Miễn Trừ</h2>
              <p className="text-xs text-[#475569]">Cam kết an toàn và minh bạch cho cộng đồng FMVN</p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-[#E8EEF5] rounded-md text-[#64748B] hover:text-[#0F172A] transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-5 sm:p-6 space-y-5 text-sm text-[#475569] leading-relaxed font-sans">
          
          {/* Section 1: Non-Profit Disclaimer */}
          <section className="bg-[#F1F4F8] p-5 rounded-lg border border-slate-200 space-y-2.5">
            <h3 className="text-[#0F172A] font-bold font-display flex items-center gap-2 text-base">
              <FileText size={16} className="text-[#2563EB]" />
              1. Tuyên bố phi lợi nhuận & Bản quyền thương hiệu
            </h3>
            <p className="text-xs sm:text-sm text-[#334155]">
              <strong>FM Res Hub</strong> là một trang web độc lập, hoạt động hoàn toàn phi thương mại và phi lợi nhuận do cộng đồng người chơi <em>Football Manager Việt Nam</em> phát triển.
            </p>
            <p className="text-xs text-[#475569]">
              Thương hiệu <strong>Football Manager</strong>, logo và các tài sản liên quan thuộc quyền sở hữu trí tuệ của <em>Sports Interactive Limited</em> và <em>SEGA Publishing Europe Ltd</em>. Chúng tôi không phải là đại diện hay đối tác chính thức của SEGA / Sports Interactive. Các tệp tin được tổng hợp trên website đều là các tác phẩm do người chơi và người sáng tạo nội dung tự phát triển (fan-made mods).
            </p>
          </section>

          {/* Section 2: Safe Browsing & Anti-Malware */}
          <section className="bg-[#F1F4F8] p-5 rounded-lg border border-slate-200 space-y-2.5">
            <h3 className="text-[#0F172A] font-bold font-display flex items-center gap-2 text-base">
              <CheckCircle2 size={16} className="text-[#2563EB]" />
              2. Cam kết an toàn & Phòng chống kỹ thuật xã hội (Anti-Malware Policy)
            </h3>
            <ul className="text-xs sm:text-sm space-y-2 list-disc list-inside text-[#475569]">
              <li>
                <strong className="text-[#0F172A]">Không lưu trữ mã độc:</strong> Website hoàn toàn không tải lên, phân phối hay tiếp tay cho việc phát tán phần mềm độc hại (trojan, spyware, adware, ransomware) hoặc bất kỳ tệp thực thi nào (.exe, .bat, .vbs) gây nguy hiểm cho máy tính người dùng.
              </li>
              <li>
                <strong className="text-[#0F172A]">Định dạng tệp tin an toàn:</strong> Toàn bộ tài nguyên là các gói đồ họa (ảnh .png), gói giao diện game (file cấu hình .xml, .fmf) và chiến thuật game (.tac).
              </li>
              <li>
                <strong className="text-[#0F172A]">Minh bạch liên kết:</strong> Website không chèn quảng cáo lừa đảo, không sử dụng trang rút gọn link độc hại gây hiểu nhầm (phishing) hay các nút tải xuống giả mạo (deceptive download buttons). Mọi nút tải về đều thông báo rõ ràng máy chủ lưu trữ (Google Drive, MediaFire, Fshare, Mega...).
              </li>
            </ul>
          </section>

          {/* Section 3: Privacy & Credential Harvesting Protection */}
          <section className="bg-[#F1F4F8] p-5 rounded-lg border border-slate-200 space-y-2.5">
            <h3 className="text-[#0F172A] font-bold font-display flex items-center gap-2 text-base">
              <Lock size={16} className="text-[#D97706]" />
              3. Chính sách quyền riêng tư (Không thu thập dữ liệu cá nhân)
            </h3>
            <p className="text-xs sm:text-sm text-[#334155]">
              Chúng tôi tôn trọng quyền riêng tư của mọi khách truy cập:
            </p>
            <ul className="text-xs sm:text-sm space-y-1.5 list-disc list-inside text-[#475569]">
              <li>Website không yêu cầu người dùng thông thường tạo tài khoản hay đăng nhập.</li>
              <li>Website tuyệt đối không thu thập mật khẩu tài khoản Google, Facebook, email cá nhân hay thông tin thẻ tín dụng/ngân hàng của người dùng.</li>
              <li>Tính năng Đăng nhập trên thanh menu chỉ dành riêng cho Ban quản trị viên được chỉ định để cập nhật bài viết bài bản.</li>
            </ul>
          </section>

          {/* Section 4: DMCA and Takedown Contact */}
          <section className="bg-[#F1F4F8] p-5 rounded-lg border border-slate-200 space-y-3">
            <h3 className="text-[#0F172A] font-bold font-display flex items-center gap-2 text-base">
              <Mail size={16} className="text-rose-600" />
              4. Báo cáo liên kết vi phạm & Quy trình xử lý DMCA (Takedown Notice)
            </h3>
            <p className="text-xs sm:text-sm text-[#475569]">
              Nếu bạn là tác giả của bất kỳ tài nguyên nào hoặc phát hiện có liên kết không an toàn, hỏng link hoặc vi phạm bản quyền, vui lòng liên hệ ngay với chúng tôi. Ban quản trị cam kết sẽ kiểm tra và gỡ bỏ liên kết trong vòng <strong className="text-[#0F172A]">24 giờ</strong>:
            </p>
            <div className="bg-white p-3.5 rounded-lg border border-slate-200 text-xs space-y-1 font-mono text-[#334155]">
              <p>• Email tiếp nhận: <a href="mailto:tanlan.2001@gmail.com" className="text-[#1D4ED8] underline">tanlan.2001@gmail.com</a></p>
              <p>• Facebook Quản trị viên: <a href="https://www.facebook.com/tanlan.2001/" target="_blank" rel="noreferrer" className="text-[#1D4ED8] underline">facebook.com/tanlan.2001/</a></p>
              <p>• Cộng đồng FMVN: <a href="https://www.facebook.com/groups/fmvnofficial" target="_blank" rel="noreferrer" className="text-[#1D4ED8] underline">facebook.com/groups/fmvnofficial</a></p>
            </div>
          </section>

        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 border-t border-slate-200 bg-[#F1F4F8] flex justify-end">
          <button 
            onClick={onClose} 
            className="px-5 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg text-xs font-bold transition-colors shadow-sm"
          >
            Đã hiểu & Đóng
          </button>
        </div>

      </div>
    </div>
  );
}
