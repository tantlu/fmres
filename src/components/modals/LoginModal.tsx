import { useState } from 'react';
import { LogIn, Lock, Mail, X } from 'lucide-react';
import { signInWithEmailAndPassword, type Auth, signOut, signInAnonymously } from 'firebase/auth';

export default function LoginModal({ isOpen, onClose, auth, adminEmail }: { isOpen: boolean; onClose: () => void; auth: Auth | null; adminEmail: string }) {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) {
      setErrorMsg("Hệ thống xác thực chưa được cấu hình.");
      return;
    }
    setErrorMsg('');
    setSubmitting(true);
    try {
      const cred = await signInWithEmailAndPassword(auth, email, pass);
      if (cred.user.email !== adminEmail) {
        setErrorMsg("Tài khoản không có quyền Quản trị viên.");
        await signOut(auth); 
        await signInAnonymously(auth);
      } else {
        onClose();
      }
    } catch (err: unknown) { 
      setErrorMsg("Lỗi đăng nhập: " + (err instanceof Error ? err.message : String(err))); 
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 px-4" onClick={onClose}>
      <div className="bg-[#FAFBFC] rounded-xl p-7 w-full max-w-sm shadow-xl border border-slate-200 relative" onClick={e => e.stopPropagation()}>
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-[#64748B] hover:text-[#0F172A] p-1 rounded-md hover:bg-[#E8EEF5] transition-colors"
        >
          <X size={18} />
        </button>

        <div className="text-center mb-5">
          <div className="w-12 h-12 bg-blue-50 border border-blue-200 rounded-lg flex items-center justify-center mx-auto mb-3 text-[#2563EB]">
            <LogIn size={22} />
          </div>
          <h3 className="text-xl font-bold text-[#0F172A] font-display">Quản Trị Viên</h3>
          <p className="text-xs text-[#475569] mt-1">Hệ thống biên tập & quản lý tài nguyên FMVN</p>
        </div>

        {/* Security disclaimer for scanners and users */}
        <div className="mb-4 p-2.5 rounded-lg bg-[#F1F4F8] border border-slate-200 text-[11px] text-[#475569] text-center leading-relaxed">
          Cổng quản trị nội bộ. Website không yêu cầu và không thu thập thông tin đăng nhập từ khách truy cập.
        </div>

        {errorMsg && (
          <div className="mb-4 p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700 text-center">
            {errorMsg}
          </div>
        )}

        <form id="admin-cms-auth-form" onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-mono font-bold text-[#475569] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <Mail size={13} /> Email quản trị
            </label>
            <input 
              id="admin-email-field"
              name="admin_login_username"
              type="email" 
              autoComplete="username"
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              className="w-full bg-white border border-slate-300 rounded-lg p-3 text-sm text-[#0F172A] outline-none focus:border-[#2563EB] transition-colors placeholder:text-slate-400" 
              placeholder="admin@example.com" 
              required
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-bold text-[#475569] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <Lock size={13} /> Mật khẩu
            </label>
            <input 
              id="admin-password-field"
              name="admin_login_key"
              type="password" 
              autoComplete="current-password"
              value={pass} 
              onChange={e => setPass(e.target.value)} 
              className="w-full bg-white border border-slate-300 rounded-lg p-3 text-sm text-[#0F172A] outline-none focus:border-[#2563EB] transition-colors placeholder:text-slate-400" 
              placeholder="••••••••" 
              required
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-3">
            <button 
              type="button" 
              onClick={onClose} 
              className="px-4 py-2 text-xs font-semibold text-[#475569] hover:text-[#0F172A] bg-[#F1F4F8] hover:bg-[#E8EEF5] border border-slate-200 rounded-lg transition-colors"
            >
              Hủy
            </button>
            <button 
              type="submit" 
              disabled={submitting}
              className="px-5 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-50 text-white rounded-lg text-xs font-bold transition-colors shadow-sm"
            >
              {submitting ? 'Đang xử lý...' : 'Đăng nhập'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}