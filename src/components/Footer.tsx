interface FooterProps {
  onOpenPolicy?: () => void;
}

export default function Footer({ onOpenPolicy }: FooterProps) {
  return (
    <footer className="bg-[#FAFBFC] text-[#475569] py-10 border-t border-slate-200 text-xs">
      <div className="container mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left space-y-1.5">
          <div className="font-display font-extrabold text-lg uppercase tracking-wider text-[#0F172A]">
            FM <span className="text-[#2563EB]">HUB</span>
          </div>
          <p className="text-[#64748B] text-xs max-w-md leading-relaxed">
            Chuyên trang chia sẻ tài nguyên Football Manager (Việt Hóa, Graphics, Tactics, Database), hướng dẫn cài đặt chi tiết và phi thương mại cho cộng đồng FMVN.
          </p>
        </div>

        <div className="flex flex-col items-center md:items-end gap-3">
          <div className="flex flex-wrap justify-center items-center gap-4 text-xs text-[#475569]">
            <button
              type="button"
              onClick={onOpenPolicy}
              className="hover:text-[#0F172A] transition-colors"
            >
              Chính sách an toàn &amp; Bản quyền
            </button>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <button
              type="button"
              onClick={onOpenPolicy}
              className="hover:text-[#0F172A] transition-colors"
            >
              Miễn trừ trách nhiệm
            </button>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <button
              type="button"
              onClick={onOpenPolicy}
              className="hover:text-[#0F172A] transition-colors"
            >
              Báo cáo nội dung
            </button>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-4 text-xs text-[#64748B]">
            <a href="https://www.facebook.com/groups/fmvnofficial" target="_blank" rel="noopener noreferrer" className="hover:text-[#2563EB] transition-colors">
              Facebook Group
            </a>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <a href="https://www.youtube.com/@tenfm3024" target="_blank" rel="noopener noreferrer" className="hover:text-[#2563EB] transition-colors">
              YouTube
            </a>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <a href="https://www.facebook.com/tanlan.2001/" target="_blank" rel="noopener noreferrer" className="hover:text-[#2563EB] transition-colors">
              Liên hệ Quản trị viên
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
