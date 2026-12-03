import { useState } from 'react';
import {
  Copy, Check, Folder, Monitor, Apple, Terminal,
  CheckCircle2, Sparkles, ChevronDown,
  Layers, HardDrive, HelpCircle, ShieldAlert,
  AlertTriangle, Wrench, Trash2, FolderTree
} from 'lucide-react';
import { type Category, type GameVersion } from '../types';
import { sanitizeGameVersion } from '../utils';
import {
  FM27_GUIDES,
  FM27_VARIANT_OPTIONS,
  FM27_EXTRACT_TOOLS,
  resolveFm27GuideKey,
  getFm27VariantGroup,
  type Fm27Launcher
} from '../data/fm27InstallGuides';

interface InstallPathHelperProps {
  category?: Category | string;
  version?: GameVersion | string;
  compact?: boolean;
  allowCategorySwitch?: boolean;
}

type SupportedGuideVersion = 'FM27' | 'FM26' | 'FM24' | 'FM23';

const GUIDE_CATEGORIES = [
  'Face',
  'Logo',
  'Kits',
  'Tactics',
  'Database',
  'Mods',
  'Skin',
  'Việt hóa',
  'Tools'
];

const GUIDE_VERSIONS: SupportedGuideVersion[] = ['FM27', 'FM26', 'FM24', 'FM23'];

function mapInitialVersion(rawVersion?: string): SupportedGuideVersion {
  const clean = sanitizeGameVersion(rawVersion);
  if (clean === 'FM26') return 'FM26';
  if (clean === 'FM24') return 'FM24';
  if (clean === 'FM23') return 'FM23';
  return 'FM27';
}

function mapInitialCategory(rawCategory?: string): string {
  if (!rawCategory || rawCategory === 'All' || rawCategory === 'FM Version' || rawCategory === 'Guide' || rawCategory === 'Bài viết') {
    return 'Face';
  }
  return rawCategory;
}

export default function InstallPathHelper({
  category = 'Face',
  version = 'FM27',
  compact = false,
  allowCategorySwitch = false
}: InstallPathHelperProps) {
  const [os, setOs] = useState<'win' | 'mac'>('win');
  const [versionOverride, setVersionOverride] = useState<{ baseProp: string; value: SupportedGuideVersion } | null>(null);
  const [categoryOverride, setCategoryOverride] = useState<{ baseProp: string; value: string } | null>(null);
  const [variantOverride, setVariantOverride] = useState<{ cat: string; value: string } | null>(null);
  const [launcher, setLauncher] = useState<Fm27Launcher>('steam');
  const [copied, setCopied] = useState(false);
  const [checkedState, setCheckedState] = useState<{ scope: string; steps: number[] }>({ scope: '', steps: [1] });
  const [isExpanded, setIsExpanded] = useState(!compact);
  const [activeDetailTab, setActiveDetailTab] = useState<'none' | 'warnings' | 'troubleshoot' | 'uninstall'>(
    compact ? 'none' : 'warnings'
  );

  // Dành riêng cho Skin FM26 (đổi engine Unity)
  const [fm26SkinMethod, setFm26SkinMethod] = useState<'manager' | 'manual'>('manager');
  const [winPlatform, setWinPlatform] = useState<'steam' | 'xbox'>('steam');

  const baseVerProp = version || '';
  const activeVersion =
    versionOverride && versionOverride.baseProp === baseVerProp
      ? versionOverride.value
      : mapInitialVersion(version);

  const baseCatProp = category || '';
  const activeCategory =
    categoryOverride && categoryOverride.baseProp === baseCatProp
      ? categoryOverride.value
      : mapInitialCategory(category);

  const variantGroup = getFm27VariantGroup(activeCategory);
  const variantOptions = variantGroup ? FM27_VARIANT_OPTIONS[variantGroup] : null;
  const variantId =
    variantOverride && variantOverride.cat === activeCategory
      ? variantOverride.value
      : variantOptions
        ? variantOptions[0].id
        : '';

  const handleSelectCategory = (cat: string) => {
    setCategoryOverride({ baseProp: baseCatProp, value: cat });
  };

  const isFm27 = activeVersion === 'FM27';
  const isFm26 = activeVersion === 'FM26';
  const isSkin = activeCategory.toLowerCase().includes('skin') || activeCategory.toLowerCase().includes('giao diện');

  // Dữ liệu FM27 cụ thể theo từng loại tài nguyên
  const fm27GuideKey = resolveFm27GuideKey(activeCategory, variantId);
  const fm27Guide = FM27_GUIDES[fm27GuideKey] || FM27_GUIDES.face;
  const currentScope = `${activeVersion}:${fm27GuideKey}:${activeCategory}`;
  const checkedSteps = checkedState.scope === currentScope ? checkedState.steps : [1];

  // Chuẩn hóa tên thư mục theo năm FM (FM27 dùng "Football Manager 27" theo chuẩn tài liệu FM27)
  const getFmFolderYear = (ver: SupportedGuideVersion) => {
    if (ver === 'FM27') return 'Football Manager 27';
    if (ver === 'FM26') return 'Football Manager 2026';
    if (ver === 'FM24') return 'Football Manager 2024';
    if (ver === 'FM23') return 'Football Manager 2023';
    return 'Football Manager 27';
  };

  // Xác định thư mục con tài liệu (cho FM26 / FM24 / FM23 và fallback)
  const getSubfolder = (cat?: string) => {
    const c = (cat || '').toLowerCase();
    if (c.includes('face')) return 'graphics/faces';
    if (c.includes('logo')) return 'graphics/logos';
    if (c.includes('kit')) return 'graphics/kits';
    if (c.includes('tactic') || c.includes('chiến thuật')) return 'tactics';
    if (c.includes('database') || c.includes('dữ liệu') || c.includes('editor')) return 'editor data';
    if (c.includes('skin') || c.includes('giao diện')) return 'skins';
    if (c.includes('view') || c.includes('shortlist')) return 'views';
    if (c.includes('việt hóa') || c.includes('ngôn ngữ')) return 'languages';
    if (c.includes('mod')) return 'graphics';
    return 'graphics';
  };

  const folderYear = getFmFolderYear(activeVersion);
  const subfolder = getSubfolder(activeCategory);

  const winDocPath = `%USERPROFILE%\\Documents\\Sports Interactive\\${folderYear}\\${subfolder.replace(/\//g, '\\')}`;
  const macDocPath = `~/Library/Application Support/Sports Interactive/${folderYear}/${subfolder}`;

  const fm26SteamPath = `C:\\Program Files (x86)\\Steam\\steamapps\\common\\Football Manager 2026\\fm_Data\\StreamingAssets\\aa\\StandaloneWindows64\\`;
  const fm26XboxPath = `XboxGames\\Football Manager 2026\\Content\\fm_Data\\StreamingAssets\\aa\\StandaloneWindows64\\`;

  // Xác định đường dẫn hiển thị hiện tại
  let currentPath = '';
  let oneDriveHint: string | undefined;

  if (isFm27) {
    if (os === 'win') {
      if (fm27Guide.launcherPathsWin) {
        currentPath = fm27Guide.launcherPathsWin[launcher];
      } else {
        currentPath = fm27Guide.winPath;
        oneDriveHint = fm27Guide.winOneDriveHint;
      }
    } else {
      if (fm27Guide.launcherPathsMac) {
        const macLauncher = launcher === 'epic' ? 'epic' : 'steam';
        currentPath = fm27Guide.launcherPathsMac[macLauncher];
      } else {
        currentPath = fm27Guide.macPath;
      }
    }
  } else if (isFm26 && isSkin && os === 'win' && fm26SkinMethod === 'manual') {
    currentPath = winPlatform === 'steam' ? fm26SteamPath : fm26XboxPath;
  } else if (os === 'win') {
    currentPath = winDocPath;
  } else {
    currentPath = macDocPath;
  }

  const handleCopy = (textToCopy?: string) => {
    const target = textToCopy || currentPath;
    if (!target) return;
    navigator.clipboard.writeText(target);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const toggleStep = (step: number) => {
    const nextSteps = checkedSteps.includes(step)
      ? checkedSteps.filter(s => s !== step)
      : [...checkedSteps, step];
    setCheckedState({ scope: currentScope, steps: nextSteps });
  };

  const activeSteps = isFm27
    ? fm27Guide.steps
    : isFm26 && isSkin && os === 'win'
      ? [
          {
            id: 1,
            text: fm26SkinMethod === 'manager'
              ? 'Tải và mở tiện ích FM Skins Manager (tự nhận diện đường dẫn cài game).'
              : 'Sao lưu thư mục StandaloneWindows64, sau đó giải nén và chép đè file mod skin (.asset/.bundle) vào đúng thư mục.'
          },
          {
            id: 2,
            text: fm26SkinMethod === 'manager'
              ? 'Bật (Toggle ON) bộ skin mong muốn trong FM Skins Manager.'
              : 'Đảm bảo các file bundle/asset đã được ghi đè hoàn chỉnh vào game.'
          },
          {
            id: 3,
            text: 'Khởi động Football Manager 2026 và thưởng thức giao diện mới!'
          }
        ]
      : isSkin
        ? [
            {
              id: 1,
              text: `Giải nén toàn bộ thư mục skin vào đúng thư mục: ${os === 'win' ? 'Documents\\...\\skins\\' : '~/Library/.../skins/'} (tự tạo thư mục nếu chưa có).`
            },
            {
              id: 2,
              text: 'Vào game: Preferences (Tùy chọn) → Advanced → Interface → tại mục Skin, chọn skin vừa cài.'
            },
            {
              id: 3,
              text: 'Bỏ tích "Use caching", tích chọn "Reload skin when confirming changes in Preferences" → nhấn Confirm / Reload Skin.'
            }
          ]
        : [
            {
              id: 1,
              text: `Giải nén file tải về vào đúng thư mục: ${subfolder} (tạo mới nếu chưa có thư mục con này).`
            },
            {
              id: 2,
              text: os === 'mac'
                ? 'Mẹo macOS: Mở Finder → nhấn tổ hợp phím Command + Shift + G → dán đường dẫn đã sao chép để truy cập nhanh.'
                : 'Mở game: vào mục Preferences (Tùy chọn) → Advanced → Interface (Giao diện).'
            },
            {
              id: 3,
              text: 'Bỏ tích "Use caching" (Bộ nhớ đệm) → Bấm nút "Reload Skin" (Tải lại giao diện) để game nhận tài nguyên mới.'
            }
          ];

  const completedCount = activeSteps.filter(s => checkedSteps.includes(s.id)).length;

  return (
    <div className="bg-[#FAFBFC] rounded-xl border border-slate-200 p-4 md:p-5 space-y-4 shadow-sm">
      {/* Header */}
      <div className="flex items-start sm:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-2.5 min-w-0">
          <div className="p-2 bg-[#E8EEF5] text-[#2563EB] rounded-lg border border-slate-200 shrink-0">
            <Folder size={17} />
          </div>
          <div className="min-w-0">
            <h4 className="text-sm md:text-base font-display font-bold uppercase tracking-wide text-[#0F172A] leading-snug">
              {isFm27 ? fm27Guide.title : 'Trợ lý đường dẫn cài đặt thông minh'}
            </h4>
            <p className="text-[11px] text-[#475569] mt-0.5 leading-relaxed">
              {isFm27
                ? `Chuẩn FM27 (Unity Engine · Thư mục ${folderYear}) — Luôn đọc README đi kèm từng pack.`
                : isFm26 && isSkin
                  ? 'FM26 đổi mới engine giao diện: áp dụng cơ chế quản lý skin đặc biệt'
                  : 'Tự động tính toán theo hệ điều hành & cấu trúc thư mục Football Manager'}
            </p>
          </div>
        </div>

        {compact && (
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-[#475569] hover:text-[#0F172A] p-1.5 rounded-lg hover:bg-[#E8EEF5] transition-colors shrink-0"
            title="Thu gọn / Mở rộng"
          >
            <ChevronDown size={18} className={`transform transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
          </button>
        )}
      </div>

      {isExpanded && (
        <div className="space-y-4 pt-1">
          {/* Optional Category Switcher (khi mở từ Guide / FM Version / Home) */}
          {allowCategorySwitch && (
            <div className="flex items-center gap-1.5 flex-wrap pb-3 border-b border-slate-200">
              <span className="text-[11px] font-semibold text-[#475569] mr-1">Loại tài nguyên:</span>
              {GUIDE_CATEGORIES.map(cat => {
                const isSelected = activeCategory.toLowerCase() === cat.toLowerCase();
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleSelectCategory(cat)}
                    className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[#2563EB] text-white'
                        : 'bg-[#F1F4F8] text-[#475569] hover:text-[#0F172A] border border-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          )}

          {/* Top Control Bar: OS Switcher + Version Selector */}
          <div className="flex items-center justify-between gap-3 flex-wrap pb-3 border-b border-slate-200">
            <div className="flex items-center gap-1 p-1 bg-[#F1F4F8] rounded-lg border border-slate-200">
              <button
                type="button"
                onClick={() => setOs('win')}
                className={`px-3 py-1 rounded text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                  os === 'win'
                    ? 'bg-[#2563EB] text-white'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                <Monitor size={13} />
                <span>Windows (PC)</span>
              </button>
              <button
                type="button"
                onClick={() => setOs('mac')}
                className={`px-3 py-1 rounded text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                  os === 'mac'
                    ? 'bg-[#2563EB] text-white'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                <Apple size={13} />
                <span>macOS</span>
              </button>
            </div>

            {/* Version Switcher */}
            <div className="flex items-center gap-1 p-1 bg-[#F1F4F8] rounded-lg border border-slate-200">
              {GUIDE_VERSIONS.map(ver => (
                <button
                  key={ver}
                  type="button"
                  onClick={() => {
                    setVersionOverride({ baseProp: baseVerProp, value: ver });
                  }}
                  className={`px-2.5 py-1 rounded text-xs font-mono font-bold transition-colors whitespace-nowrap shrink-0 ${
                    activeVersion === ver
                      ? 'bg-[#0F172A] text-white'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {ver}
                </button>
              ))}
            </div>
          </div>

          {/* FM27 Quick Compatibility Metadata Line (No pill clutter, hairline typography) */}
          {isFm27 && (
            <div className="flex items-center gap-x-3 gap-y-1 flex-wrap text-xs text-[#475569]">
              <span className="font-semibold text-[#1D4ED8]">{fm27Guide.installationTypeLabel}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>
                Save mới: <strong className="text-[#0F172A]">{fm27Guide.requiresNewSave}</strong>
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>
                Cập nhật game: <strong className="text-[#0F172A]">{fm27Guide.requiresGameRestart}</strong>
              </span>
              {fm27Guide.requiresBackup && (
                <>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span className="font-semibold text-[#B45309]">Khuyến nghị sao lưu trước</span>
                </>
              )}
            </div>
          )}

          {/* FM27 Sub-Variant Selector (Kits 2D/3D, Skin Thường/Plugin, Mods Real Name Fix/Assets) */}
          {isFm27 && variantOptions && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {variantOptions.map(opt => {
                const isSelected = fm27GuideKey === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setVariantOverride({ cat: activeCategory, value: opt.id });
                    }}
                    className={`text-left p-2.5 rounded-lg border transition-colors ${
                      isSelected
                        ? 'bg-[#EFF6FF] border-[#2563EB] text-[#0F172A]'
                        : 'bg-[#F1F4F8] border-slate-200 text-[#475569] hover:border-slate-300 hover:text-[#0F172A]'
                    }`}
                  >
                    <div className={`text-xs font-bold ${isSelected ? 'text-[#1D4ED8]' : 'text-[#0F172A]'}`}>
                      {opt.label}
                    </div>
                    <div className="text-[11px] text-[#64748B] mt-0.5">{opt.shortDesc}</div>
                  </button>
                );
              })}
            </div>
          )}

          {/* FM27 Launcher Selector (cho Real Name Fix cài trong Game Folder) */}
          {isFm27 && (fm27Guide.launcherPathsWin || fm27Guide.launcherPathsMac) && (
            <div className="flex items-center justify-between gap-2 flex-wrap bg-[#F1F4F8] p-2.5 rounded-lg border border-slate-200">
              <span className="text-xs font-semibold text-[#334155] flex items-center gap-1.5">
                <HardDrive size={14} className="text-[#2563EB]" />
                Chọn nền tảng cài FM27 của bạn:
              </span>
              <div className="flex items-center gap-1 bg-[#FAFBFC] p-1 rounded-md border border-slate-200 text-xs">
                {(['steam', 'epic', ...(os === 'win' ? ['xbox'] : [])] as Fm27Launcher[]).map(l => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setLauncher(l)}
                    className={`px-2.5 py-1 rounded font-bold transition-colors whitespace-nowrap shrink-0 ${
                      launcher === l || (os === 'mac' && launcher === 'xbox' && l === 'steam')
                        ? 'bg-[#2563EB] text-white'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {l === 'steam' ? 'Steam' : l === 'epic' ? 'Epic Games' : 'Xbox / Game Pass'}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TRƯỜNG HỢP ĐẶC BIỆT: SKIN FM26 (Giữ nguyên hỗ trợ FM26)   */}
          {/* ======================================================== */}
          {isFm26 && isSkin && os === 'win' ? (
            <div className="space-y-3.5 bg-[#F1F4F8] p-4 rounded-xl border border-amber-200">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2 text-[#B45309] font-bold text-xs">
                  <Sparkles size={15} className="text-[#D97706]" />
                  <span>Chọn phương thức cài Skin cho FM26:</span>
                </div>

                <div className="flex items-center gap-1 bg-[#FAFBFC] p-1 rounded-lg border border-slate-200 text-xs flex-wrap">
                  <button
                    type="button"
                    onClick={() => setFm26SkinMethod('manager')}
                    className={`px-2.5 py-1 rounded font-bold transition-colors whitespace-nowrap shrink-0 ${
                      fm26SkinMethod === 'manager'
                        ? 'bg-[#D97706] text-white'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    Cách 1: FM Skins Manager (Khuyên dùng)
                  </button>
                  <button
                    type="button"
                    onClick={() => setFm26SkinMethod('manual')}
                    className={`px-2.5 py-1 rounded font-bold transition-colors whitespace-nowrap shrink-0 ${
                      fm26SkinMethod === 'manual'
                        ? 'bg-[#2563EB] text-white'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    Cách 2: Ghi đè thủ công
                  </button>
                </div>
              </div>

              {fm26SkinMethod === 'manager' ? (
                <div className="space-y-3 bg-[#FAFBFC] p-3.5 rounded-lg border border-amber-200">
                  <div className="flex items-start gap-2.5">
                    <div className="p-1.5 bg-amber-50 text-[#D97706] border border-amber-200 rounded-lg shrink-0 mt-0.5">
                      <Layers size={16} />
                    </div>
                    <div className="text-xs text-[#334155] leading-relaxed">
                      <p className="font-bold text-[#0F172A] mb-1">
                        Sử dụng tiện ích <span className="text-[#B45309]">FM Skins Manager</span> (Từ FM Scout / Sortitoutsi)
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-[#475569]">
                        <li>Công cụ tự động quét và nhận diện đường dẫn cài đặt game FM26 trên máy tính.</li>
                        <li>Hỗ trợ <strong className="text-[#0F172A]">tự động sao lưu file gốc</strong> tránh rủi ro hỏng game.</li>
                        <li>Hoán đổi các bộ skin (styles, bundle) chỉ bằng <strong className="text-[#0F172A]">1 thao tác bật/tắt (Toggle ON/OFF)</strong>.</li>
                      </ul>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3 bg-[#FAFBFC] p-3.5 rounded-lg border border-slate-200">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-xs font-bold text-[#334155] flex items-center gap-1.5">
                      <HardDrive size={14} className="text-[#2563EB]" />
                      Nền tảng cài đặt FM26 của bạn:
                    </span>
                    <div className="flex items-center gap-1 bg-[#F1F4F8] p-1 rounded-lg border border-slate-200 text-xs">
                      <button
                        type="button"
                        onClick={() => setWinPlatform('steam')}
                        className={`px-2.5 py-1 rounded font-bold transition-colors whitespace-nowrap shrink-0 ${
                          winPlatform === 'steam'
                            ? 'bg-[#2563EB] text-white'
                            : 'text-[#475569] hover:text-[#0F172A]'
                        }`}
                      >
                        Steam
                      </button>
                      <button
                        type="button"
                        onClick={() => setWinPlatform('xbox')}
                        className={`px-2.5 py-1 rounded font-bold transition-colors whitespace-nowrap shrink-0 ${
                          winPlatform === 'xbox'
                            ? 'bg-[#2563EB] text-white'
                            : 'text-[#475569] hover:text-[#0F172A]'
                        }`}
                      >
                        Xbox / Game Pass
                      </button>
                    </div>
                  </div>

                  <div className="p-2.5 bg-rose-50 border border-rose-200 rounded-lg flex items-start gap-2 text-rose-800 text-xs">
                    <ShieldAlert size={16} className="text-rose-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>QUAN TRỌNG:</strong> Bạn <strong>phải sao lưu thư mục StandaloneWindows64</strong> ra một vị trí an toàn trước khi chép đè để có thể khôi phục game gốc bất cứ lúc nào!
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 p-2.5 bg-[#F1F4F8] rounded-lg border border-slate-200 font-mono text-xs text-[#1D4ED8] break-all select-all">
                    <span className="truncate">{currentPath}</span>
                    <button
                      type="button"
                      onClick={() => handleCopy(currentPath)}
                      className="shrink-0 bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-3 py-1.5 rounded text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      {copied ? <Check size={13} /> : <Copy size={13} />}
                      <span>{copied ? 'Đã chép!' : 'Chép'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* ======================================================== */
            /* HIỂN THỊ ĐƯỜNG DẪN CHUẨN (FM27 / FM26 / FM24 / FM23)     */
            /* ======================================================== */
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 flex-wrap text-xs text-[#334155]">
                <span className="font-semibold flex items-center gap-1.5">
                  <Terminal size={14} className="text-[#2563EB]" />
                  Đường dẫn thư mục cài đặt ({os === 'win' ? 'Windows' : 'macOS'}):
                </span>
                {os === 'mac' && (
                  <span className="text-[11px] text-[#1D4ED8] font-mono bg-[#F1F4F8] px-2 py-0.5 rounded border border-slate-200">
                    Finder: ⌘ + Shift + G
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between gap-2 p-3 bg-[#F1F4F8] rounded-lg border border-slate-200 font-mono text-xs text-[#1D4ED8] break-all select-all">
                <span className="truncate">{currentPath}</span>
                <button
                  type="button"
                  onClick={() => handleCopy(currentPath)}
                  className="shrink-0 bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-3 py-1.5 rounded text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap"
                  title="Sao chép đường dẫn"
                >
                  {copied ? (
                    <>
                      <Check size={13} />
                      <span>Đã chép!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Sao chép</span>
                    </>
                  )}
                </button>
              </div>

              {copied && (
                <p className="text-[11px] text-[#1D4ED8] flex items-center gap-1 font-medium pt-0.5">
                  <CheckCircle2 size={12} />
                  {os === 'win'
                    ? 'Đã sao chép! Mở File Explorer và dán vào thanh địa chỉ.'
                    : 'Đã sao chép! Mở Finder > nhấn Command + Shift + G > dán đường dẫn.'}
                </p>
              )}

              {/* Lưu ý OneDrive trên Windows / Library ẩn trên Mac cho FM27 */}
              {isFm27 && os === 'win' && oneDriveHint && (
                <div className="text-[11px] text-[#475569] bg-[#F1F4F8] px-3 py-2 rounded-lg border border-slate-200 leading-relaxed">
                  <strong className="text-[#0F172A]">Lưu ý Windows OneDrive:</strong> Nếu thư mục Documents đồng bộ OneDrive, FM27 sẽ đọc từ{' '}
                  <code className="font-mono text-[#1D4ED8] select-all">{oneDriveHint}</code>. Không tạo song song hai thư mục ở cả hai nơi.
                </div>
              )}

              {isFm27 && os === 'mac' && (
                <div className="text-[11px] text-[#475569] bg-[#F1F4F8] px-3 py-2 rounded-lg border border-slate-200 leading-relaxed">
                  <strong className="text-[#0F172A]">Mẹo macOS:</strong> Thư mục <code className="font-mono">~/Library</code> thường bị ẩn — mở Finder, nhấn{' '}
                  <code className="font-mono text-[#1D4ED8]">Command + Shift + G</code> rồi dán đường dẫn trên. Nếu chưa thấy thư mục{' '}
                  <code className="font-mono">Football Manager 27</code>, hãy mở game 1 lần rồi thoát hẳn.
                </div>
              )}
            </div>
          )}

          {/* Folder tip */}
          <div className="bg-[#F1F4F8] p-3 rounded-lg border border-slate-200 text-xs text-[#475569] flex items-start gap-2">
            <HelpCircle size={14} className="text-[#2563EB] shrink-0 mt-0.5" />
            <span className="leading-relaxed">
              <strong className="text-[#0F172A]">Lưu ý thư mục:</strong> Nếu thư mục{' '}
              <code className="text-[#1D4ED8] font-mono bg-white px-1 py-0.5 rounded border border-slate-200">
                {isFm27 ? fm27Guide.subfolderLabel : subfolder}
              </code>{' '}
              chưa có sẵn trong User Data, bạn tự tạo thư mục mới với đúng tên đó (hoặc mở FM27 một lần rồi thoát để game khởi tạo sẵn).
            </span>
          </div>

          {/* Interactive Step-by-Step Checklist */}
          <div className="bg-[#F1F4F8] p-3.5 rounded-lg border border-slate-200 space-y-2.5">
            <div className="flex items-center justify-between text-xs text-[#0F172A] font-semibold">
              <span className="flex items-center gap-1.5">
                <Sparkles size={13} className="text-[#2563EB]" />
                Quy trình cài đặt chi tiết ({activeVersion} · {isFm27 ? fm27Guide.categoryKey : activeCategory})
              </span>
              <span className="text-[11px] text-[#64748B] font-mono tabular-nums">
                {completedCount}/{activeSteps.length}
              </span>
            </div>

            <div className="space-y-1.5">
              {activeSteps.map(step => renderChecklistStep(step))}
            </div>
          </div>

          {/* Ví dụ cấu trúc thư mục đúng / sai (cho Face, Logo, Kits 2D, Skin thường FM27) */}
          {!compact && isFm27 && fm27Guide.folderExample && (
            <div className={`grid gap-2.5 ${fm27Guide.folderBadExample ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'}`}>
              <div className="bg-[#F1F4F8] border border-slate-200 rounded-lg p-3">
                <div className="text-[11px] font-bold text-[#1D4ED8] flex items-center gap-1.5 mb-1.5">
                  <FolderTree size={13} />
                  <span>Cấu trúc thư mục chuẩn</span>
                </div>
                <pre className="text-[11px] font-mono text-[#0F172A] whitespace-pre overflow-x-auto leading-relaxed">
                  {fm27Guide.folderExample}
                </pre>
              </div>
              {fm27Guide.folderBadExample && (
                <div className="bg-rose-50/70 border border-rose-200 rounded-lg p-3">
                  <div className="text-[11px] font-bold text-rose-700 flex items-center gap-1.5 mb-1.5">
                    <AlertTriangle size={13} />
                    <span>Tránh lỗi lồng thư mục</span>
                  </div>
                  <pre className="text-[11px] font-mono text-rose-900 whitespace-pre overflow-x-auto leading-relaxed">
                    {fm27Guide.folderBadExample}
                  </pre>
                </div>
              )}
            </div>
          )}

          {/* FM27 Deep-Dive Tabs: Lưu ý / Khắc phục lỗi / Backup & Gỡ Mod */}
          {isFm27 && (
            <div className="border border-slate-200 rounded-lg overflow-hidden bg-[#FAFBFC]">
              <div className="flex items-center gap-1 p-1.5 bg-[#F1F4F8] border-b border-slate-200 overflow-x-auto">
                <button
                  type="button"
                  onClick={() => setActiveDetailTab(prev => prev === 'warnings' ? 'none' : 'warnings')}
                  className={`px-2.5 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                    activeDetailTab === 'warnings'
                      ? 'bg-[#D97706] text-white'
                      : 'text-[#475569] hover:text-[#0F172A] hover:bg-white'
                  }`}
                >
                  <AlertTriangle size={13} />
                  <span>Lưu ý quan trọng ({fm27Guide.warnings.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveDetailTab(prev => prev === 'troubleshoot' ? 'none' : 'troubleshoot')}
                  className={`px-2.5 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                    activeDetailTab === 'troubleshoot'
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#475569] hover:text-[#0F172A] hover:bg-white'
                  }`}
                >
                  <Wrench size={13} />
                  <span>Khắc phục lỗi thường gặp</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveDetailTab(prev => prev === 'uninstall' ? 'none' : 'uninstall')}
                  className={`px-2.5 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                    activeDetailTab === 'uninstall'
                      ? 'bg-[#0F172A] text-white'
                      : 'text-[#475569] hover:text-[#0F172A] hover:bg-white'
                  }`}
                >
                  <Trash2 size={13} />
                  <span>Sao lưu &amp; Gỡ Mod</span>
                </button>
              </div>

              {activeDetailTab === 'warnings' && (
                <div className="p-3.5 space-y-2 text-xs text-[#334155]">
                  <ul className="space-y-1.5 list-disc list-inside leading-relaxed">
                    {fm27Guide.warnings.map((w, idx) => (
                      <li key={idx}>{w}</li>
                    ))}
                  </ul>
                  {fm27Guide.toolsHint && (
                    <p className="text-[11px] text-[#1D4ED8] pt-1 font-medium border-t border-slate-200">
                      Công cụ gợi ý: {fm27Guide.toolsHint}
                    </p>
                  )}
                </div>
              )}

              {activeDetailTab === 'troubleshoot' && (
                <div className="p-3.5 space-y-2 text-xs text-[#334155]">
                  <div className="font-bold text-[#0F172A]">{fm27Guide.troubleshooting.title}</div>
                  <ul className="space-y-1.5 list-disc list-inside leading-relaxed">
                    {fm27Guide.troubleshooting.bullets.map((b, idx) => (
                      <li key={idx}>{b}</li>
                    ))}
                  </ul>
                  <div className="pt-1.5 border-t border-slate-200 text-[11px] text-[#64748B]">
                    Giải nén chuẩn: Windows ({FM27_EXTRACT_TOOLS.win.join(', ')}) · macOS ({FM27_EXTRACT_TOOLS.mac.join(', ')}).
                  </div>
                </div>
              )}

              {activeDetailTab === 'uninstall' && (
                <div className="p-3.5 space-y-2 text-xs text-[#334155]">
                  <ul className="space-y-1.5 list-disc list-inside leading-relaxed">
                    {fm27Guide.uninstallSteps.map((u, idx) => (
                      <li key={idx}>{u}</li>
                    ))}
                  </ul>
                  <p className="text-[11px] text-[#64748B] pt-1 border-t border-slate-200">
                    Mẹo an toàn: Luôn giữ bản sao lưu Save Career và chỉ gỡ từng mod một để khoanh vùng nếu game gặp lỗi.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );

  function renderChecklistStep(step: { id: number; text: string }) {
    const isDone = checkedSteps.includes(step.id);
    return (
      <button
        key={step.id}
        type="button"
        onClick={() => toggleStep(step.id)}
        className={`w-full text-left flex items-start gap-2.5 p-2 rounded-md text-xs transition-colors ${
          isDone
            ? 'bg-blue-50 text-[#475569] border border-blue-200 line-through'
            : 'bg-[#FAFBFC] text-[#334155] border border-slate-200 hover:border-slate-300'
        }`}
      >
        <span
          className={`w-4 h-4 rounded flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold ${
            isDone ? 'bg-[#2563EB] text-white' : 'border border-slate-300 text-[#64748B]'
          }`}
        >
          {isDone ? '✓' : step.id}
        </span>
        <span className="leading-snug">{step.text}</span>
      </button>
    );
  }
}
