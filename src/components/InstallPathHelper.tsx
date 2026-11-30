import { useState, useEffect, useMemo } from 'react';
import {
  Copy, Check, Folder, Monitor, Apple, Terminal,
  CheckCircle2, Sparkles, ChevronDown,
  Layers, HardDrive, HelpCircle, ShieldAlert,
  Edit3, RotateCcw, Plus, Trash2, Save, X, Tag, ArrowUp, ArrowDown
} from 'lucide-react';
import { type Category, type GameVersion, type CustomItemInstallGuide, type InstallGuideConfig, toSlug } from '../types';
import { sanitizeGameVersion } from '../utils';
import {
  DEFAULT_INSTALL_GUIDES,
  loadInstallGuides,
  saveInstallGuide,
  resetInstallGuide,
  deleteCustomInstallGuide,
  resolveMatchedGuideKeys,
  getFmFolderYear,
  computeInstallPath,
  formatGuideText
} from '../data/installGuides';

interface InstallPathHelperProps {
  category?: Category | string;
  tags?: string[];
  version?: GameVersion | string;
  compact?: boolean;
  customGuide?: CustomItemInstallGuide;
  onSaveItemCustomGuide?: (customGuide: CustomItemInstallGuide) => void;
}

const HELPER_VERSIONS: { label: string; value: string }[] = [
  { label: 'FM27', value: 'FM27' },
  { label: 'FM26', value: 'FM26' },
  { label: 'FM24', value: 'FM24' },
  { label: 'FM23', value: 'FM23' },
  { label: 'FM22-', value: 'FM Cũ hơn' },
];

const GUIDES_UPDATED_EVENT = 'fm-install-guides-updated';

export default function InstallPathHelper({
  category = 'Mods',
  tags = [],
  version = 'FM26',
  compact = false,
  customGuide,
  onSaveItemCustomGuide
}: InstallPathHelperProps) {
  const [guides, setGuides] = useState<Record<string, InstallGuideConfig>>(() => loadInstallGuides());
  const [os, setOs] = useState<'win' | 'mac'>('win');
  const [copied, setCopied] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<number[]>([1]);
  const [isExpanded, setIsExpanded] = useState(!compact);

  // FM Version & active tag state (reset cleanly when item props change)
  const initialVer = sanitizeGameVersion(version) || 'FM26';
  const propSignature = `${category}|${(tags || []).join(',')}|${version}|${customGuide?.tagKey || ''}`;
  const [prevPropSignature, setPrevPropSignature] = useState(propSignature);
  const [selectedVersion, setSelectedVersion] = useState<string>(initialVer);

  // Listen for guide updates from other mounted InstallPathHelper instances
  useEffect(() => {
    const handleSync = () => {
      setGuides(loadInstallGuides());
    };
    window.addEventListener(GUIDES_UPDATED_EVENT, handleSync);
    return () => window.removeEventListener(GUIDES_UPDATED_EVENT, handleSync);
  }, []);

  // Resolve matched tag keys from item's tags + category
  const matchedKeys = useMemo(
    () => resolveMatchedGuideKeys(category, tags, guides),
    [category, tags, guides]
  );

  // Active tag key being viewed
  const [activeTagKey, setActiveTagKey] = useState<string>(() => {
    if (customGuide?.enabled && customGuide.tagKey && guides[customGuide.tagKey]) {
      return customGuide.tagKey;
    }
    return matchedKeys[0] || 'mods';
  });

  if (propSignature !== prevPropSignature) {
    setPrevPropSignature(propSignature);
    setSelectedVersion(sanitizeGameVersion(version) || 'FM26');
    if (customGuide?.enabled && customGuide.tagKey && guides[customGuide.tagKey]) {
      setActiveTagKey(customGuide.tagKey);
    } else if (matchedKeys[0]) {
      setActiveTagKey(matchedKeys[0]);
    }
  }

  // FM26 Skin special states
  const [fm26SkinMethod, setFm26SkinMethod] = useState<'manager' | 'manual'>('manager');
  const [winPlatform, setWinPlatform] = useState<'steam' | 'xbox'>('steam');

  // Inline Editor states
  const [isEditing, setIsEditing] = useState(false);
  const [isCreatingTag, setIsCreatingTag] = useState(false);
  const [editScope, setEditScope] = useState<'tag' | 'item'>('tag');
  const [savedNotice, setSavedNotice] = useState<string>('');

  // Draft form for editing
  const [draftLabel, setDraftLabel] = useState('');
  const [draftSubfolder, setDraftSubfolder] = useState('');
  const [draftWinOverride, setDraftWinOverride] = useState('');
  const [draftMacOverride, setDraftMacOverride] = useState('');
  const [draftNote, setDraftNote] = useState('');
  const [draftSteps, setDraftSteps] = useState<string[]>([]);
  const [draftAliases, setDraftAliases] = useState('');

  const activeGuide: InstallGuideConfig = guides[activeTagKey] || guides.mods || DEFAULT_INSTALL_GUIDES.mods;
  const usingItemOverride = Boolean(customGuide?.enabled);

  // Effective config (item override takes precedence when enabled and on its target tag or default)
  const effectiveSubfolder = (usingItemOverride && customGuide?.subfolder)
    ? customGuide.subfolder
    : activeGuide.subfolder;
  const effectiveWinOverride = (usingItemOverride && customGuide?.winPathOverride !== undefined)
    ? customGuide.winPathOverride
    : activeGuide.winPathOverride;
  const effectiveMacOverride = (usingItemOverride && customGuide?.macPathOverride !== undefined)
    ? customGuide.macPathOverride
    : activeGuide.macPathOverride;
  const effectiveNote = (usingItemOverride && customGuide?.note)
    ? customGuide.note
    : activeGuide.note;
  const effectiveSteps = (usingItemOverride && customGuide?.steps && customGuide.steps.length > 0)
    ? customGuide.steps
    : activeGuide.steps;

  const isFm26 = selectedVersion === 'FM26';
  const isSkin = activeTagKey === 'skin';
  const folderYear = getFmFolderYear(selectedVersion);

  // FM26 Skin manual paths
  const fm26SteamPath = `C:\\Program Files (x86)\\Steam\\steamapps\\common\\Football Manager 2026\\fm_Data\\StreamingAssets\\aa\\StandaloneWindows64\\`;
  const fm26XboxPath = `XboxGames\\Football Manager 2026\\Content\\fm_Data\\StreamingAssets\\aa\\StandaloneWindows64\\`;

  // Compute displayed path
  const currentPath = (isFm26 && isSkin && os === 'win' && fm26SkinMethod === 'manual' && !effectiveWinOverride)
    ? (winPlatform === 'steam' ? fm26SteamPath : fm26XboxPath)
    : computeInstallPath(os, folderYear, effectiveSubfolder, effectiveWinOverride, effectiveMacOverride);

  // Open editor populated with current tag or item config
  const openEditor = (scope: 'tag' | 'item' = 'tag', newTagMode = false) => {
    setIsExpanded(true);
    setEditScope(scope);
    setIsCreatingTag(newTagMode);

    if (newTagMode) {
      setDraftLabel('');
      setDraftSubfolder('graphics/');
      setDraftWinOverride('');
      setDraftMacOverride('');
      setDraftNote('');
      setDraftSteps([
        'Giải nén file mod vào thư mục: {SUBFOLDER}.',
        'Mở game → Preferences → Advanced → Interface.',
        'Bỏ tích "Use caching" → Bấm Reload Skin để áp dụng.'
      ]);
      setDraftAliases('');
    } else if (scope === 'item' && customGuide?.enabled) {
      setDraftLabel(activeGuide.label);
      setDraftSubfolder(customGuide.subfolder || activeGuide.subfolder);
      setDraftWinOverride(customGuide.winPathOverride || '');
      setDraftMacOverride(customGuide.macPathOverride || '');
      setDraftNote(customGuide.note || activeGuide.note);
      setDraftSteps(customGuide.steps && customGuide.steps.length > 0 ? [...customGuide.steps] : [...activeGuide.steps]);
      setDraftAliases((activeGuide.aliases || []).join(', '));
    } else {
      setDraftLabel(activeGuide.label);
      setDraftSubfolder(activeGuide.subfolder);
      setDraftWinOverride(activeGuide.winPathOverride || '');
      setDraftMacOverride(activeGuide.macPathOverride || '');
      setDraftNote(activeGuide.note);
      setDraftSteps([...activeGuide.steps]);
      setDraftAliases((activeGuide.aliases || []).join(', '));
    }
    setIsEditing(true);
  };

  // Switch tag inside editor to edit another tag template directly
  const handleSelectEditTag = (key: string) => {
    const target = guides[key];
    if (!target) return;
    setActiveTagKey(key);
    setIsCreatingTag(false);
    setEditScope('tag');
    setDraftLabel(target.label);
    setDraftSubfolder(target.subfolder);
    setDraftWinOverride(target.winPathOverride || '');
    setDraftMacOverride(target.macPathOverride || '');
    setDraftNote(target.note);
    setDraftSteps([...target.steps]);
    setDraftAliases((target.aliases || []).join(', '));
  };

  const handleSaveEditor = () => {
    const cleanSteps = draftSteps.map(s => s.trim()).filter(Boolean);
    const finalSteps = cleanSteps.length > 0 ? cleanSteps : ['Giải nén file vào thư mục {SUBFOLDER}.'];

    if (editScope === 'item' && onSaveItemCustomGuide) {
      onSaveItemCustomGuide({
        enabled: true,
        tagKey: activeTagKey,
        subfolder: draftSubfolder.trim() || 'graphics',
        winPathOverride: draftWinOverride.trim(),
        macPathOverride: draftMacOverride.trim(),
        note: draftNote.trim(),
        steps: finalSteps
      });
      setIsEditing(false);
      flashSaved('Đã lưu hướng dẫn riêng cho mod này!');
      return;
    }

    const label = draftLabel.trim() || activeGuide.label || 'Custom Mod';
    const targetId = isCreatingTag ? (toSlug(label) || 'custom-mod') : activeTagKey;
    const aliasesList = draftAliases
      .split(',')
      .map(a => a.trim().toLowerCase())
      .filter(Boolean);

    if (!aliasesList.includes(label.toLowerCase())) {
      aliasesList.unshift(label.toLowerCase());
    }

    const updated = saveInstallGuide({
      id: targetId,
      label,
      aliases: aliasesList,
      subfolder: draftSubfolder.trim() || 'graphics',
      winPathOverride: draftWinOverride.trim(),
      macPathOverride: draftMacOverride.trim(),
      note: draftNote.trim(),
      steps: finalSteps
    });

    setGuides(updated);
    setActiveTagKey(targetId);
    setIsCreatingTag(false);
    setIsEditing(false);
    window.dispatchEvent(new Event(GUIDES_UPDATED_EVENT));
    flashSaved(`Đã lưu hướng dẫn cho tag "${label}"!`);
  };

  const handleResetTag = () => {
    const updated = resetInstallGuide(activeTagKey);
    setGuides(updated);
    if (!updated[activeTagKey]) {
      setActiveTagKey('mods');
    } else {
      const target = updated[activeTagKey];
      setDraftLabel(target.label);
      setDraftSubfolder(target.subfolder);
      setDraftWinOverride(target.winPathOverride || '');
      setDraftMacOverride(target.macPathOverride || '');
      setDraftNote(target.note);
      setDraftSteps([...target.steps]);
      setDraftAliases((target.aliases || []).join(', '));
    }
    window.dispatchEvent(new Event(GUIDES_UPDATED_EVENT));
    flashSaved('Đã khôi phục hướng dẫn mặc định!');
  };

  const handleDeleteCustomTag = () => {
    if (!activeGuide.isCustomTag) return;
    const updated = deleteCustomInstallGuide(activeTagKey);
    setGuides(updated);
    setActiveTagKey('mods');
    setIsEditing(false);
    window.dispatchEvent(new Event(GUIDES_UPDATED_EVENT));
    flashSaved(`Đã xóa tag "${activeGuide.label}"!`);
  };

  const flashSaved = (msg: string) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(''), 3000);
  };

  const handleCopy = (textToCopy?: string) => {
    const target = textToCopy || currentPath;
    if (!target) return;
    navigator.clipboard.writeText(target);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const toggleStep = (step: number) => {
    setCompletedSteps(prev =>
      prev.includes(step) ? prev.filter(s => s !== step) : [...prev, step]
    );
  };

  // Compute steps for display
  const displaySteps = useMemo(() => {
    if (isFm26 && isSkin && os === 'win' && !usingItemOverride) {
      if (fm26SkinMethod === 'manager') {
        return [
          'Tải và mở tiện ích FM Skins Manager (tự nhận diện đường dẫn cài game FM26).',
          'Bật (Toggle ON) bộ skin mong muốn trong FM Skins Manager.',
          'Khởi động Football Manager 2026 và thưởng thức giao diện mới!'
        ];
      }
      return [
        'Sao lưu thư mục StandaloneWindows64, sau đó giải nén và chép đè file mod skin (.asset/.bundle) vào đúng thư mục.',
        'Đảm bảo các file bundle/asset đã được ghi đè hoàn chỉnh vào game.',
        'Khởi động Football Manager 2026 và kiểm tra giao diện mới!'
      ];
    }

    return effectiveSteps.map((step, idx) => {
      const formatted = formatGuideText(step, {
        year: folderYear,
        subfolder: effectiveSubfolder,
        osLabel: os === 'win' ? 'Windows' : 'macOS'
      });
      if (idx === 1 && os === 'mac' && !effectiveMacOverride && step.includes('Preferences')) {
        return `${formatted} (Mẹo macOS: nhấn ⌘ + Shift + G trong Finder để dán nhanh đường dẫn).`;
      }
      return formatted;
    });
  }, [isFm26, isSkin, os, usingItemOverride, fm26SkinMethod, effectiveSteps, folderYear, effectiveSubfolder, effectiveMacOverride]);

  const allGuideEntries = Object.values(guides);

  return (
    <div className="bg-[#140c2b] rounded-2xl border border-violet-500/25 p-4 md:p-5 shadow-xl space-y-4">
      {/* Header */}
      <div className="flex items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-gradient-to-br from-cyan-500/20 to-violet-500/20 text-cyan-400 rounded-xl border border-cyan-500/30 shadow-inner shrink-0">
            <Folder size={18} />
          </div>
          <div>
            <h4 className="text-sm md:text-base font-extrabold text-white font-display flex items-center gap-2 flex-wrap">
              <span>Trợ lý hướng dẫn cài đặt thông minh</span>
              {isFm26 && isSkin ? (
                <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/40">
                  FM26 SKIN ENGINE
                </span>
              ) : (
                <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
                  {activeGuide.label.toUpperCase()} · 1-CLICK COPY
                </span>
              )}
              {usingItemOverride && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  TÙY CHỈNH RIÊNG
                </span>
              )}
            </h4>
            <p className="text-[11px] text-slate-400 mt-0.5">
              {isFm26 && isSkin
                ? 'FM26 đổi mới engine giao diện: áp dụng cơ chế quản lý skin đặc biệt'
                : 'Tự động nhận diện theo Tag Mod, phiên bản FM & hệ điều hành (có thể chỉnh sửa theo từng tag)'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => isEditing ? setIsEditing(false) : openEditor(usingItemOverride && onSaveItemCustomGuide ? 'item' : 'tag', false)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all border ${
              isEditing
                ? 'bg-rose-500/15 text-rose-300 border-rose-500/30 hover:bg-rose-500/25'
                : 'bg-[#1c133a] text-cyan-300 hover:text-white border-cyan-500/30 hover:bg-violet-900/50'
            }`}
            title="Chỉnh sửa đường dẫn & các bước hướng dẫn theo Tag Mod"
          >
            {isEditing ? <X size={14} /> : <Edit3 size={14} />}
            <span className="hidden sm:inline">{isEditing ? 'Đóng sửa' : 'Sửa hướng dẫn'}</span>
          </button>

          {compact && (
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-violet-300 hover:text-white p-1.5 rounded-lg hover:bg-violet-900/30 transition-colors"
              title="Thu gọn / Mở rộng"
            >
              <ChevronDown size={18} className={`transform transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
            </button>
          )}
        </div>
      </div>

      {/* Save Confirmation Toast */}
      {savedNotice && (
        <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 size={15} className="shrink-0" />
          <span>{savedNotice}</span>
        </div>
      )}

      {isExpanded && (
        <div className="space-y-4 pt-1">
          {/* ======================================================== */}
          {/* INLINE EDITOR MODE (CHỈNH SỬA HƯỚNG DẪN THEO TAG / MOD)  */}
          {/* ======================================================== */}
          {isEditing ? (
            <div className="bg-[#0e0720] rounded-2xl border border-cyan-500/35 p-4 space-y-4 shadow-inner">
              <div className="flex items-center justify-between gap-2 flex-wrap pb-3 border-b border-violet-500/20">
                <div className="flex items-center gap-2 text-xs font-bold text-cyan-300">
                  <Edit3 size={15} />
                  <span>
                    {isCreatingTag
                      ? 'Tạo mẫu hướng dẫn cho Tag mới'
                      : editScope === 'item'
                        ? 'Chỉnh sửa hướng dẫn riêng cho bài/mod này'
                        : `Chỉnh sửa hướng dẫn chuẩn cho Tag: ${activeGuide.label}`}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  {onSaveItemCustomGuide && !isCreatingTag && (
                    <div className="flex items-center bg-[#180f33] p-0.5 rounded-lg border border-violet-500/25 text-[11px]">
                      <button
                        type="button"
                        onClick={() => openEditor('tag', false)}
                        className={`px-2 py-1 rounded-md font-bold transition-all ${
                          editScope === 'tag' ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        Theo Tag ({activeGuide.label})
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditor('item', false)}
                        className={`px-2 py-1 rounded-md font-bold transition-all ${
                          editScope === 'item' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        Riêng Mod này
                      </button>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => openEditor('tag', true)}
                    className="px-2.5 py-1 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/30 text-[11px] font-bold flex items-center gap-1 transition-colors"
                  >
                    <Plus size={12} />
                    <span>+ Thêm Tag mới</span>
                  </button>
                </div>
              </div>

              {/* Select which Tag template to edit */}
              {editScope === 'tag' && !isCreatingTag && (
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-violet-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Tag size={12} className="text-cyan-400" />
                    <span>Chọn Tag Mod cần chỉnh sửa:</span>
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {allGuideEntries.map(g => {
                      const isSel = g.id === activeTagKey;
                      const isMatched = matchedKeys.includes(g.id);
                      return (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => handleSelectEditTag(g.id)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all border flex items-center gap-1 ${
                            isSel
                              ? 'bg-gradient-to-r from-violet-600 to-cyan-600 text-white border-cyan-400/50 shadow-sm'
                              : isMatched
                                ? 'bg-[#1c133a] text-cyan-300 border-cyan-500/30 hover:border-cyan-400'
                                : 'bg-[#150d2b] text-slate-300 border-violet-500/20 hover:text-white'
                          }`}
                        >
                          <span>{g.label}</span>
                          {isMatched && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" title="Khớp với mod hiện tại" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Tag Name & Aliases (when editing tag) */}
              {editScope === 'tag' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-violet-300 uppercase tracking-wider mb-1">
                      Tên Tag / Loại Mod *
                    </label>
                    <input
                      type="text"
                      value={draftLabel}
                      onChange={e => setDraftLabel(e.target.value)}
                      disabled={!isCreatingTag && Boolean(DEFAULT_INSTALL_GUIDES[activeTagKey])}
                      placeholder="VD: Stadium, Balls, Face..."
                      className="w-full bg-[#150d2b] border border-violet-500/30 rounded-lg p-2 text-xs text-white focus:border-cyan-400 outline-none disabled:opacity-70"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-violet-300 uppercase tracking-wider mb-1">
                      Từ khóa nhận diện tự động (cách nhau dấu phẩy)
                    </label>
                    <input
                      type="text"
                      value={draftAliases}
                      onChange={e => setDraftAliases(e.target.value)}
                      placeholder="face, faces, facepack..."
                      className="w-full bg-[#150d2b] border border-violet-500/30 rounded-lg p-2 text-xs text-white focus:border-cyan-400 outline-none"
                    />
                  </div>
                </div>
              )}

              {/* Subfolder & Path overrides */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-cyan-300 uppercase tracking-wider mb-1">
                    Thư mục con (Subfolder)
                  </label>
                  <input
                    type="text"
                    value={draftSubfolder}
                    onChange={e => setDraftSubfolder(e.target.value)}
                    placeholder="graphics/faces"
                    className="w-full bg-[#150d2b] border border-violet-500/30 rounded-lg p-2 text-xs font-mono text-cyan-200 focus:border-cyan-400 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-violet-300 uppercase tracking-wider mb-1">
                    Đường dẫn Windows tùy chỉnh (nếu khác mặc định)
                  </label>
                  <input
                    type="text"
                    value={draftWinOverride}
                    onChange={e => setDraftWinOverride(e.target.value)}
                    placeholder="Để trống để tự tính theo {YEAR}\{SUBFOLDER}"
                    className="w-full bg-[#150d2b] border border-violet-500/30 rounded-lg p-2 text-xs font-mono text-slate-200 focus:border-cyan-400 outline-none placeholder:text-slate-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-violet-300 uppercase tracking-wider mb-1">
                    Đường dẫn macOS tùy chỉnh (nếu khác mặc định)
                  </label>
                  <input
                    type="text"
                    value={draftMacOverride}
                    onChange={e => setDraftMacOverride(e.target.value)}
                    placeholder="Để trống để tự tính theo {YEAR}/{SUBFOLDER}"
                    className="w-full bg-[#150d2b] border border-violet-500/30 rounded-lg p-2 text-xs font-mono text-slate-200 focus:border-cyan-400 outline-none placeholder:text-slate-500"
                  />
                </div>
              </div>

              <p className="text-[10px] text-slate-400">
                Mẹo biến tự động: Dùng <code className="text-cyan-300">{'{YEAR}'}</code> cho tên phiên bản FM (VD: Football Manager 2026) và <code className="text-cyan-300">{'{SUBFOLDER}'}</code> cho thư mục con.
              </p>

              {/* Note */}
              <div>
                <label className="block text-[11px] font-bold text-violet-300 uppercase tracking-wider mb-1">
                  Lưu ý quan trọng cho loại Mod này
                </label>
                <textarea
                  rows={2}
                  value={draftNote}
                  onChange={e => setDraftNote(e.target.value)}
                  placeholder="Nhập ghi chú đặc biệt (VD: Nhớ kiểm tra file config.xml...)"
                  className="w-full bg-[#150d2b] border border-violet-500/30 rounded-lg p-2 text-xs text-white focus:border-cyan-400 outline-none"
                />
              </div>

              {/* Steps Editor */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-bold text-violet-300 uppercase tracking-wider">
                    Quy trình từng bước ({draftSteps.length} bước)
                  </label>
                  <button
                    type="button"
                    onClick={() => setDraftSteps(prev => [...prev, ''])}
                    className="text-[11px] font-bold text-cyan-300 hover:text-white flex items-center gap-1 px-2 py-1 rounded bg-cyan-500/15 border border-cyan-500/30"
                  >
                    <Plus size={12} /> Thêm bước
                  </button>
                </div>

                <div className="space-y-2">
                  {draftSteps.map((stepText, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className="w-6 h-8 rounded-lg bg-[#1c133a] border border-violet-500/30 flex items-center justify-center text-[11px] font-bold text-cyan-300 shrink-0">
                        {idx + 1}
                      </span>
                      <input
                        type="text"
                        value={stepText}
                        onChange={e => {
                          const next = [...draftSteps];
                          next[idx] = e.target.value;
                          setDraftSteps(next);
                        }}
                        placeholder={`Nội dung bước ${idx + 1}...`}
                        className="flex-grow bg-[#150d2b] border border-violet-500/25 rounded-lg p-2 text-xs text-white focus:border-cyan-400 outline-none"
                      />
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => {
                            if (idx === 0) return;
                            const next = [...draftSteps];
                            [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
                            setDraftSteps(next);
                          }}
                          className="p-1.5 rounded bg-[#180f33] text-slate-400 hover:text-white disabled:opacity-30"
                          title="Di chuyển lên"
                        >
                          <ArrowUp size={12} />
                        </button>
                        <button
                          type="button"
                          disabled={idx === draftSteps.length - 1}
                          onClick={() => {
                            if (idx === draftSteps.length - 1) return;
                            const next = [...draftSteps];
                            [next[idx + 1], next[idx]] = [next[idx], next[idx + 1]];
                            setDraftSteps(next);
                          }}
                          className="p-1.5 rounded bg-[#180f33] text-slate-400 hover:text-white disabled:opacity-30"
                          title="Di chuyển xuống"
                        >
                          <ArrowDown size={12} />
                        </button>
                        <button
                          type="button"
                          disabled={draftSteps.length <= 1}
                          onClick={() => setDraftSteps(prev => prev.filter((_, i) => i !== idx))}
                          className="p-1.5 rounded bg-[#180f33] text-rose-400 hover:bg-rose-500/20 disabled:opacity-30"
                          title="Xóa bước"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Editor Footer Actions */}
              <div className="flex items-center justify-between gap-2 flex-wrap pt-3 border-t border-violet-500/20">
                <div className="flex items-center gap-2">
                  {editScope === 'tag' && !isCreatingTag && DEFAULT_INSTALL_GUIDES[activeTagKey] && (
                    <button
                      type="button"
                      onClick={handleResetTag}
                      className="px-3 py-1.5 rounded-lg bg-[#180f33] hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <RotateCcw size={13} />
                      <span>Khôi phục mặc định</span>
                    </button>
                  )}
                  {editScope === 'tag' && !isCreatingTag && activeGuide.isCustomTag && (
                    <button
                      type="button"
                      onClick={handleDeleteCustomTag}
                      className="px-3 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 text-xs font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <Trash2 size={13} />
                      <span>Xóa Tag này</span>
                    </button>
                  )}
                  {editScope === 'item' && onSaveItemCustomGuide && customGuide?.enabled && (
                    <button
                      type="button"
                      onClick={() => {
                        onSaveItemCustomGuide({ enabled: false });
                        setIsEditing(false);
                        flashSaved('Đã tắt tùy chỉnh riêng, quay về mẫu theo Tag!');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#180f33] hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <RotateCcw size={13} />
                      <span>Dùng lại mẫu theo Tag</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => { setIsEditing(false); setIsCreatingTag(false); }}
                    className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-bold transition-colors"
                  >
                    Hủy
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveEditor}
                    className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-violet-600/30 transition-all"
                  >
                    <Save size={13} />
                    <span>Lưu hướng dẫn</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* ======================================================== */}
              {/* TAG MOD SELECTOR & OS / VERSION BAR                      */}
              {/* ======================================================== */}
              <div className="space-y-3 pb-2 border-b border-violet-500/15">
                {/* Tag Selector Row */}
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[11px] font-bold text-violet-300/80 uppercase tracking-wider flex items-center gap-1 mr-1">
                      <Tag size={12} className="text-cyan-400" />
                      <span>Loại Mod / Tag:</span>
                    </span>
                    {allGuideEntries.map(g => {
                      const isActive = g.id === activeTagKey;
                      const isMatched = matchedKeys.includes(g.id);
                      return (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => {
                            setActiveTagKey(g.id);
                            setCompletedSteps([1]);
                          }}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all border flex items-center gap-1 ${
                            isActive
                              ? 'bg-gradient-to-r from-cyan-600 to-violet-600 text-white border-cyan-400/50 shadow-sm'
                              : isMatched
                                ? 'bg-[#221644] text-cyan-300 border-cyan-500/35 hover:text-white'
                                : 'bg-[#1a1036] text-slate-400 border-violet-500/20 hover:text-white hover:border-violet-400/40'
                          }`}
                          title={isMatched ? 'Tag khớp với bài/mod này' : `Xem hướng dẫn cài đặt ${g.label}`}
                        >
                          <span>{g.label}</span>
                          {isMatched && !isActive && (
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* OS Switcher & FM Version Selector */}
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-1.5 p-1 bg-[#1c133a] rounded-xl border border-violet-500/20">
                    <button
                      type="button"
                      onClick={() => setOs('win')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                        os === 'win'
                          ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md border border-violet-400/40'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Monitor size={14} />
                      <span>Windows (PC)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setOs('mac')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                        os === 'mac'
                          ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md border border-violet-400/40'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Apple size={14} />
                      <span>macOS</span>
                    </button>
                  </div>

                  {/* Quick FM Version Switcher */}
                  <div className="flex items-center gap-1 bg-[#1c133a] p-1 rounded-xl border border-violet-500/20">
                    {HELPER_VERSIONS.map(v => (
                      <button
                        key={v.value}
                        type="button"
                        onClick={() => setSelectedVersion(v.value)}
                        className={`px-2 py-1 rounded-lg text-[11px] font-bold transition-all ${
                          selectedVersion === v.value
                            ? 'bg-violet-600 text-white shadow-sm'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {v.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* ======================================================== */}
              {/* TRƯỜNG HỢP ĐẶC BIỆT: SKIN FM26                           */}
              {/* ======================================================== */}
              {isFm26 && isSkin && os === 'win' && !effectiveWinOverride ? (
                <div className="space-y-3.5 bg-gradient-to-br from-[#1b103b] to-[#120a27] p-4 rounded-2xl border border-amber-500/30 shadow-lg">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2 text-amber-300 font-bold text-xs">
                      <Sparkles size={15} className="text-amber-400" />
                      <span>Chọn phương thức cài Skin cho FM26:</span>
                    </div>

                    <div className="flex items-center gap-1 bg-[#0f0722] p-1 rounded-xl border border-amber-500/20 text-xs">
                      <button
                        type="button"
                        onClick={() => setFm26SkinMethod('manager')}
                        className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                          fm26SkinMethod === 'manager'
                            ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-sm'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        Cách 1: FM Skins Manager (Khuyên dùng)
                      </button>
                      <button
                        type="button"
                        onClick={() => setFm26SkinMethod('manual')}
                        className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                          fm26SkinMethod === 'manual'
                            ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-sm'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        Cách 2: Ghi đè thủ công
                      </button>
                    </div>
                  </div>

                  {fm26SkinMethod === 'manager' ? (
                    <div className="space-y-3 bg-[#0c061d] p-3.5 rounded-xl border border-amber-500/20">
                      <div className="flex items-start gap-2.5">
                        <div className="p-1.5 bg-amber-500/20 text-amber-300 rounded-lg shrink-0 mt-0.5">
                          <Layers size={16} />
                        </div>
                        <div className="text-xs text-slate-200 leading-relaxed">
                          <p className="font-bold text-white mb-1">
                            Sử dụng tiện ích <span className="text-amber-300">FM Skins Manager</span> (Từ FM Scout / Sortitoutsi)
                          </p>
                          <ul className="list-disc list-inside space-y-1 text-slate-300">
                            <li>Công cụ tự động quét và nhận diện đường dẫn cài đặt game FM26 trên máy tính.</li>
                            <li>Hỗ trợ <strong>tự động sao lưu file gốc</strong> tránh rủi ro hỏng game.</li>
                            <li>Hoán đổi các bộ skin (styles, bundle) chỉ bằng <strong>1 thao tác bật/tắt (Toggle ON/OFF)</strong>.</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3 bg-[#0c061d] p-3.5 rounded-xl border border-violet-500/30">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                          <HardDrive size={14} className="text-cyan-400" />
                          Nền tảng cài đặt FM26 của bạn:
                        </span>
                        <div className="flex items-center gap-1 bg-[#180f33] p-1 rounded-lg border border-violet-500/20 text-xs">
                          <button
                            type="button"
                            onClick={() => setWinPlatform('steam')}
                            className={`px-2.5 py-1 rounded font-bold ${
                              winPlatform === 'steam' ? 'bg-violet-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            Steam
                          </button>
                          <button
                            type="button"
                            onClick={() => setWinPlatform('xbox')}
                            className={`px-2.5 py-1 rounded font-bold ${
                              winPlatform === 'xbox' ? 'bg-violet-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            Xbox / Game Pass
                          </button>
                        </div>
                      </div>

                      <div className="p-2.5 bg-rose-950/40 border border-rose-500/40 rounded-xl flex items-start gap-2 text-rose-200 text-xs">
                        <ShieldAlert size={16} className="text-rose-400 shrink-0 mt-0.5" />
                        <span>
                          <strong>QUAN TRỌNG:</strong> Hãy <strong>sao lưu thư mục StandaloneWindows64</strong> trước khi chép đè để có thể khôi phục game gốc bất cứ lúc nào!
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2 p-2.5 bg-[#080414] rounded-xl border border-violet-500/30 font-mono text-xs text-cyan-300 break-all select-all">
                        <span className="truncate">{currentPath}</span>
                        <button
                          type="button"
                          onClick={() => handleCopy(currentPath)}
                          className="shrink-0 bg-violet-600 hover:bg-violet-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-md border border-violet-400/30"
                        >
                          {copied ? <Check size={13} className="text-emerald-300" /> : <Copy size={13} />}
                          <span>{copied ? 'Đã chép!' : 'Chép'}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                /* ======================================================== */
                /* TRƯỜNG HỢP TIÊU CHUẨN THEO TỪNG TAG MOD                  */
                /* ======================================================== */
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-300">
                    <span className="font-semibold flex items-center gap-1.5">
                      <Terminal size={14} className="text-violet-400" />
                      Đường dẫn thư mục {activeGuide.label} ({os === 'win' ? 'Windows' : 'macOS'} · {selectedVersion}):
                    </span>
                    {os === 'mac' && (
                      <span className="text-[11px] text-cyan-300 font-mono bg-[#1c123b] px-2 py-0.5 rounded border border-violet-500/20">
                        Phím tắt: ⌘ + Shift + G
                      </span>
                    )}
                  </div>

                  {/* Path Display & Copy Button */}
                  <div className="flex items-center justify-between gap-2 p-3 bg-[#0d071d] rounded-xl border border-violet-500/30 font-mono text-xs text-cyan-200 break-all select-all shadow-inner">
                    <span className="truncate">{currentPath}</span>
                    <button
                      type="button"
                      onClick={() => handleCopy(currentPath)}
                      className="shrink-0 bg-violet-600 hover:bg-violet-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-md shadow-violet-600/30 transition-all hover:scale-105 active:scale-95 border border-violet-400/30"
                      title="Sao chép đường dẫn"
                    >
                      {copied ? (
                        <>
                          <Check size={13} className="text-emerald-300" />
                          <span className="text-emerald-300">Đã chép!</span>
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
                    <p className="text-[11px] text-emerald-400 flex items-center gap-1 font-medium pt-0.5">
                      <CheckCircle2 size={12} />
                      {os === 'win'
                        ? 'Đã sao chép! Mở File Explorer và dán vào thanh địa chỉ.'
                        : 'Đã sao chép! Mở Finder > nhấn Command + Shift + G > dán đường dẫn.'}
                    </p>
                  )}
                </div>
              )}

              {/* Note Box (Per Tag / Custom) */}
              <div className="bg-[#100926] p-2.5 rounded-xl border border-violet-500/20 text-xs text-slate-300 flex items-start gap-2">
                <HelpCircle size={15} className="text-cyan-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  {effectiveNote && (
                    <p className="leading-relaxed">
                      <strong className="text-cyan-300">Lưu ý ({activeGuide.label}):</strong> {formatGuideText(effectiveNote, { year: folderYear, subfolder: effectiveSubfolder })}
                    </p>
                  )}
                  <p className="text-[11px] text-slate-400">
                    Nếu thư mục con <code className="text-cyan-300 font-mono">{effectiveSubfolder}</code> chưa có sẵn, bạn chỉ cần <strong>tạo thư mục mới</strong> với đúng tên đó.
                  </p>
                </div>
              </div>

              {/* Dynamic Checklist */}
              <div className="bg-[#1b1238]/70 p-3.5 rounded-xl border border-violet-500/20 space-y-2.5">
                <div className="flex items-center justify-between text-xs text-violet-300 font-bold">
                  <span className="flex items-center gap-1.5">
                    <Sparkles size={13} className="text-cyan-400" />
                    Quy trình cài đặt {activeGuide.label} (Nhấn để đánh dấu đã làm)
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">
                    {completedSteps.filter(id => id <= displaySteps.length).length}/{displaySteps.length} hoàn thành
                  </span>
                </div>

                <div className="space-y-1.5">
                  {displaySteps.map((text, index) => {
                    const stepId = index + 1;
                    const isDone = completedSteps.includes(stepId);
                    return (
                      <button
                        key={stepId}
                        type="button"
                        onClick={() => toggleStep(stepId)}
                        className={`w-full text-left flex items-start gap-2.5 p-2 rounded-lg text-xs transition-all ${
                          isDone
                            ? 'bg-emerald-950/30 text-slate-200 border border-emerald-500/30 line-through opacity-80'
                            : 'bg-[#130d27] text-slate-300 border border-violet-500/15 hover:border-violet-400/40'
                        }`}
                      >
                        <span className={`w-4 h-4 rounded flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold ${
                          isDone ? 'bg-emerald-500 text-black' : 'border border-violet-400 text-violet-300'
                        }`}>
                          {isDone ? '✓' : stepId}
                        </span>
                        <span className="leading-snug">{text}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
