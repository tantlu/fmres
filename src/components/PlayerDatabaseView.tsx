import { useState, useMemo, useEffect } from 'react';
import { 
  Search, 
  Star, 
  Zap, 
  TrendingUp, 
  X, 
  Sparkles, 
  Filter, 
  ChevronRight, 
  FileSpreadsheet, 
  Plus, 
  Download, 
  Trash2,
  Database,
  Edit,
  Lock,
  UserCheck
} from 'lucide-react';
import { FM26_PLAYERS, type PlayerProfile } from '../data/playerDatabase';
import DatabaseManagerModal from './modals/DatabaseManagerModal';
import PlayerEditModal from './modals/PlayerEditModal';
import { exportPlayersToFile } from '../utils/excelImport';

const STORAGE_KEY = 'fm26_player_database_v2';

interface PlayerDatabaseViewProps {
  isAdmin?: boolean;
  onLoginClick?: () => void;
}

export default function PlayerDatabaseView({
  isAdmin = false,
  onLoginClick
}: PlayerDatabaseViewProps) {
  // State for players, initialized from localStorage if available
  const [players, setPlayers] = useState<PlayerProfile[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Lỗi đọc database từ localStorage:', e);
    }
    return FM26_PLAYERS;
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPosition, setSelectedPosition] = useState<string>('All');
  const [selectedTier, setSelectedTier] = useState<string>('All');
  
  // Modals
  const [activePlayerModal, setActivePlayerModal] = useState<PlayerProfile | null>(null);
  const [isManagerModalOpen, setIsManagerModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [playerToEdit, setPlayerToEdit] = useState<PlayerProfile | null>(null);

  const [toastMessage, setToastMessage] = useState<string>('');

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(players));
    } catch (e) {
      console.error('Lỗi lưu database:', e);
    }
  }, [players]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Open modal to add a brand new player
  const handleAddNewPlayerClick = () => {
    if (!isAdmin) {
      if (onLoginClick) onLoginClick();
      return;
    }
    setPlayerToEdit(null);
    setIsEditModalOpen(true);
  };

  // Open modal to edit an existing player
  const handleEditPlayerClick = (player: PlayerProfile, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!isAdmin) {
      if (onLoginClick) onLoginClick();
      return;
    }
    setPlayerToEdit(player);
    setIsEditModalOpen(true);
  };

  // Save (Create or Update) Player with full scout report
  const handleSavePlayer = (savedPlayer: PlayerProfile) => {
    setPlayers(prev => {
      const index = prev.findIndex(p => p.id === savedPlayer.id);
      if (index >= 0) {
        // Update existing player
        const updated = [...prev];
        updated[index] = savedPlayer;
        return updated;
      } else {
        // Create new player at beginning of list
        return [savedPlayer, ...prev];
      }
    });

    // If active player modal is currently viewing this player, update it as well
    if (activePlayerModal && activePlayerModal.id === savedPlayer.id) {
      setActivePlayerModal(savedPlayer);
    }

    showToast(`Đã lưu thành công cầu thủ & báo cáo trinh sát: ${savedPlayer.name}!`);
  };

  // Delete player
  const handleDeletePlayer = (id: string, name: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!isAdmin) return;
    
    if (confirm(`Bạn có chắc chắn muốn xóa cầu thủ "${name}" khỏi cơ sở dữ liệu?`)) {
      setPlayers(prev => prev.filter(p => p.id !== id));
      if (activePlayerModal && activePlayerModal.id === id) {
        setActivePlayerModal(null);
      }
      showToast(`Đã xóa cầu thủ "${name}" khỏi database`);
    }
  };

  // Bulk Import
  const handleImportPlayers = (newPlayers: PlayerProfile[], mode: 'append' | 'replace') => {
    if (!isAdmin) return;

    if (mode === 'replace') {
      setPlayers(newPlayers);
      showToast(`Đã thay thế database bằng ${newPlayers.length} cầu thủ mới!`);
    } else {
      setPlayers(prev => {
        const existingIds = new Set(prev.map(p => p.id));
        const toAdd = newPlayers.filter(p => !existingIds.has(p.id));
        return [...toAdd, ...prev];
      });
      showToast(`Đã thêm ${newPlayers.length} cầu thủ vào Database!`);
    }
  };

  const handleResetToDefault = () => {
    if (!isAdmin) return;
    setPlayers(FM26_PLAYERS);
    showToast('Đã khôi phục dữ liệu Wonderkids FM26 mặc định!');
  };

  const positions = [
    { label: 'Tất cả vị trí', value: 'All' },
    { label: 'Tiền đạo (ST)', value: 'ST' },
    { label: 'Cánh (AMR/AML)', value: 'WING' },
    { label: 'Tiền vệ (MC/AMC/DM)', value: 'MID' },
    { label: 'Hậu vệ (DC/DL/DR)', value: 'DEF' }
  ];

  const tiers = [
    { label: 'Tất cả phân loại', value: 'All' },
    { label: '⭐ Thần đồng (Wonderkid)', value: 'Wonderkid' },
    { label: '💎 Món hời giá mềm (Bargain)', value: 'Bargain' },
    { label: '🔍 Viên ngọc ẩn (Hidden Gem)', value: 'Hidden Gem' },
    { label: '👑 Đẳng cấp (World Class)', value: 'World Class' }
  ];

  const filteredPlayers = useMemo(() => {
    return players.filter(player => {
      const matchesSearch = 
        player.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        player.club.toLowerCase().includes(searchTerm.toLowerCase()) ||
        player.nationality.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesTier = selectedTier === 'All' || player.tier === selectedTier;

      const matchesPos = (() => {
        if (selectedPosition === 'All') return true;
        if (selectedPosition === 'ST') return player.position === 'ST';
        if (selectedPosition === 'WING') return player.position === 'AMR' || player.position === 'AML';
        if (selectedPosition === 'MID') return player.position === 'AMC' || player.position === 'MC' || player.position === 'DM';
        if (selectedPosition === 'DEF') return player.position === 'DC' || player.position === 'DR' || player.position === 'DL';
        return true;
      })();

      return matchesSearch && matchesTier && matchesPos;
    });
  }, [players, searchTerm, selectedPosition, selectedTier]);

  return (
    <section className="space-y-6">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#FAFBFC] border border-blue-200 text-[#0F172A] px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 text-xs font-bold animate-fadeIn">
          <Sparkles size={16} className="text-[#2563EB]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header banner with Admin Action Controls */}
      <div className="rounded-xl border border-slate-200 bg-[#FAFBFC] p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1D4ED8] mb-2">
              <span>FM Scouting &amp; Database</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-[#64748B]">Cơ sở dữ liệu trinh sát</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] font-display tracking-tight mb-2">
              Database Cầu thủ &amp; Wonderkids FM26
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
              Tra cứu hồ sơ chi tiết, báo cáo trinh sát, phân tích điểm mạnh/yếu và tiềm năng PA/CA chuẩn Football Manager.
            </p>

            <div className="mt-3 flex items-center gap-2 text-xs">
              {isAdmin ? (
                <span className="inline-flex items-center gap-1.5 text-[#1D4ED8] font-medium">
                  <UserCheck size={13} />
                  <span>Quyền Quản trị viên: Có thể tạo, sửa &amp; xóa cầu thủ</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-[#64748B]">
                  <Lock size={12} />
                  <span>Chế độ xem cộng đồng (Đăng nhập Admin để chỉnh sửa)</span>
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {isAdmin ? (
              <>
                <button
                  onClick={handleAddNewPlayerClick}
                  className="px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-sm"
                >
                  <Plus size={15} />
                  <span>Thêm cầu thủ</span>
                </button>

                <button
                  onClick={() => setIsManagerModalOpen(true)}
                  className="px-3.5 py-2 rounded-lg bg-[#F1F4F8] hover:bg-[#E8EEF5] text-[#0F172A] border border-slate-200 text-xs font-medium transition-colors flex items-center gap-1.5"
                  title="Nhập file Excel hoặc CSV vào cơ sở dữ liệu"
                >
                  <FileSpreadsheet size={14} className="text-[#2563EB]" />
                  <span>Nhập Excel / CSV</span>
                </button>
              </>
            ) : onLoginClick ? (
              <button
                onClick={onLoginClick}
                className="px-3.5 py-2 rounded-lg bg-[#F1F4F8] hover:bg-[#E8EEF5] text-[#0F172A] border border-slate-200 text-xs font-medium transition-colors flex items-center gap-1.5"
              >
                <Lock size={13} />
                <span>Đăng nhập Admin</span>
              </button>
            ) : null}

            <button
              onClick={() => exportPlayersToFile(players, 'xlsx')}
              className="px-3.5 py-2 rounded-lg bg-[#F1F4F8] hover:bg-[#E8EEF5] text-[#475569] hover:text-[#0F172A] border border-slate-200 text-xs font-medium transition-colors flex items-center gap-1.5"
              title="Xuất cơ sở dữ liệu hiện tại sang file Excel"
            >
              <Download size={14} />
              <span>Xuất Excel</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-[#FAFBFC] border border-slate-200 rounded-xl p-4 space-y-3 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search box */}
          <div className="relative flex-grow">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]" />
            <input
              type="text"
              placeholder="Tìm theo tên cầu thủ, câu lạc bộ, quốc tịch..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded-lg py-2 pl-9 pr-4 text-xs text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] transition-colors"
            />
          </div>

          {/* Position Selector */}
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide">
            {positions.map(p => (
              <button
                key={p.value}
                onClick={() => setSelectedPosition(p.value)}
                className={`whitespace-nowrap px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                  selectedPosition === p.value
                    ? 'bg-[#2563EB] text-white font-bold shadow-sm'
                    : 'bg-[#F1F4F8] text-[#475569] hover:text-[#0F172A] border border-slate-200'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tier Sub-filters & Counter */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-200 flex-wrap gap-2 text-xs">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[#475569] flex items-center gap-1 mr-1">
              <Filter size={12} /> Lọc danh hiệu:
            </span>
            {tiers.map(t => (
              <button
                key={t.value}
                onClick={() => setSelectedTier(t.value)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                  selectedTier === t.value
                    ? 'bg-blue-50 text-[#1D4ED8] border border-blue-200 font-semibold'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="text-[#475569] font-mono tabular-nums">
              Hiển thị <strong className="text-[#0F172A]">{filteredPlayers.length}</strong> / {players.length} cầu thủ
            </span>
            {isAdmin && (
              <button
                onClick={handleAddNewPlayerClick}
                className="text-[#1D4ED8] hover:text-[#2563EB] font-semibold flex items-center gap-1 transition-colors"
              >
                <Plus size={13} />
                <span>Thêm cầu thủ mới</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Empty State */}
      {filteredPlayers.length === 0 && (
        <div className="text-center py-16 px-4 bg-[#FAFBFC] rounded-xl border border-slate-200 space-y-4 shadow-sm">
          <div className="w-12 h-12 rounded-lg bg-[#F1F4F8] border border-slate-200 flex items-center justify-center mx-auto text-[#64748B]">
            <Database size={22} />
          </div>
          <h4 className="font-display text-lg font-bold text-[#0F172A]">Không tìm thấy cầu thủ nào phù hợp bộ lọc</h4>
          <p className="text-xs text-[#475569] max-w-md mx-auto">
            Thử thay đổi từ khóa tìm kiếm hoặc lọc lại theo vị trí khác.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              onClick={() => { setSearchTerm(''); setSelectedPosition('All'); setSelectedTier('All'); }}
              className="px-4 py-2 rounded-lg bg-[#F1F4F8] hover:bg-[#E8EEF5] border border-slate-200 text-xs font-semibold text-[#0F172A] transition-colors"
            >
              Đặt lại bộ lọc
            </button>
            {isAdmin && (
              <button
                onClick={handleAddNewPlayerClick}
                className="px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold transition-colors flex items-center gap-1.5 shadow-sm"
              >
                <Plus size={14} />
                <span>Thêm cầu thủ mới</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Player Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredPlayers.map(player => {
          return (
            <div
              key={player.id}
              onClick={() => setActivePlayerModal(player)}
              className="group cursor-pointer rounded-xl bg-[#FAFBFC] hover:bg-white border border-slate-200 hover:border-blue-300 transition-colors duration-200 card-optimize overflow-hidden flex flex-col justify-between relative shadow-sm"
            >
              {/* Card Top */}
              <div className="p-4 sm:p-5 space-y-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-[#F1F4F8] border border-slate-200 shrink-0 relative">
                      <img
                        src={player.image}
                        alt={player.name}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = '/images/fm_training_wonderkids_1796295216696.jpg';
                        }}
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h3 className="font-display font-bold text-base text-[#0F172A] group-hover:text-[#2563EB] transition-colors truncate">
                          {player.name}
                        </h3>
                        <span className="text-xs text-[#64748B] shrink-0 tabular-nums">({player.age})</span>
                      </div>
                      <div className="text-xs text-[#475569] font-medium truncate">
                        {player.club} · {player.nationality}
                      </div>
                    </div>
                  </div>

                  {/* Position Marker & Admin Controls */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className={`px-2 py-0.5 rounded text-xs font-bold font-mono border ${
                      player.position === 'ST' 
                        ? 'bg-rose-50 text-rose-700 border-rose-200'
                        : player.position.includes('AM') || player.position.includes('W')
                          ? 'bg-amber-50 text-[#B45309] border-amber-200'
                          : player.position.includes('M')
                            ? 'bg-blue-50 text-[#1D4ED8] border-blue-200'
                            : 'bg-sky-50 text-sky-700 border-sky-200'
                    }`}>
                      {player.position}
                    </span>

                    {/* Admin Edit & Delete Quick Buttons */}
                    {isAdmin && (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={(e) => handleEditPlayerClick(player, e)}
                          className="p-1.5 text-[#475569] hover:text-[#2563EB] bg-[#F1F4F8] rounded border border-slate-200 transition-colors"
                          title="Sửa thông tin & báo cáo scout của cầu thủ này"
                        >
                          <Edit size={13} />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => handleDeletePlayer(player.id, player.name, e)}
                          className="p-1.5 text-[#475569] hover:text-rose-600 hover:bg-rose-50 rounded transition-colors"
                          title="Xóa cầu thủ khỏi database"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* PA Rating Bar */}
                <div className="bg-[#F1F4F8] p-2.5 rounded-lg border border-slate-200 flex items-center justify-between text-xs tabular-nums">
                  <div className="flex items-center gap-1.5 text-[#B45309]">
                    <Star size={13} fill="currentColor" className="text-[#D97706]" />
                    <span className="font-mono font-bold">PA {player.pa}</span>
                    <span className="text-[11px] text-[#64748B] font-mono">· CA {player.ca}</span>
                  </div>
                  <div className="text-[#475569] font-mono text-[11px]">
                    <strong className="text-[#0F172A]">{player.value}</strong>
                  </div>
                </div>

                {/* Attributes Mini-Bar */}
                <div className="grid grid-cols-3 gap-2 text-[11px] font-mono text-center tabular-nums">
                  <div className="bg-[#F1F4F8] p-1.5 rounded border border-slate-200">
                    <span className="text-[#64748B] block text-[9px] uppercase">Tốc độ</span>
                    <strong className="text-[#1D4ED8] text-xs">{player.attributes.pace}</strong>
                  </div>
                  <div className="bg-[#F1F4F8] p-1.5 rounded border border-slate-200">
                    <span className="text-[#64748B] block text-[9px] uppercase">Chuyền</span>
                    <strong className="text-[#0F172A] text-xs">{player.attributes.passing}</strong>
                  </div>
                  <div className="bg-[#F1F4F8] p-1.5 rounded border border-slate-200">
                    <span className="text-[#64748B] block text-[9px] uppercase">Dứt điểm</span>
                    <strong className="text-[#B45309] text-xs">{player.attributes.finishing}</strong>
                  </div>
                </div>

                {/* Scout Report Excerpt */}
                <div className="space-y-1">
                  <div className="flex items-center gap-1 text-[10px] font-mono font-bold text-[#1D4ED8] uppercase tracking-wider">
                    <TrendingUp size={11} /> Nhận định trinh sát
                  </div>
                  <p className="text-xs text-[#475569] line-clamp-2 leading-relaxed">
                    {player.scoutReport}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-3 sm:px-5 bg-[#F1F4F8] border-t border-slate-200 flex items-center justify-between text-xs">
                <span className="text-[#475569] font-medium text-[11px] truncate pr-2">
                  {player.role}
                </span>
                <span className="font-semibold text-[#0F172A] group-hover:text-[#2563EB] transition-colors flex items-center gap-1 shrink-0">
                  Hồ sơ scout <ChevronRight size={13} />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Admin Player Edit / Create Modal */}
      {isEditModalOpen && (
        <PlayerEditModal
          key={playerToEdit ? playerToEdit.id : 'new-player'}
          isOpen={isEditModalOpen}
          onClose={() => {
            setIsEditModalOpen(false);
            setPlayerToEdit(null);
          }}
          playerToEdit={playerToEdit}
          onSave={handleSavePlayer}
        />
      )}

      {/* Database Manager Modal (Excel/CSV Import) */}
      <DatabaseManagerModal
        isOpen={isManagerModalOpen}
        onClose={() => setIsManagerModalOpen(false)}
        currentPlayers={players}
        onImportPlayers={handleImportPlayers}
        onAddSinglePlayer={handleSavePlayer}
        onResetToDefault={handleResetToDefault}
      />

      {/* Player Detail Scouting Modal */}
      {activePlayerModal && (
        <div 
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
          onClick={() => setActivePlayerModal(null)}
        >
          <div 
            className="bg-[#FAFBFC] rounded-xl border border-slate-200 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl p-6 relative space-y-5"
            onClick={e => e.stopPropagation()}
          >
            {/* Modal Top Actions */}
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#1D4ED8] flex items-center gap-1.5">
                <Sparkles size={13} />
                <span>Báo cáo Trinh sát · Scout Profile</span>
              </span>

              <div className="flex items-center gap-2">
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => {
                      handleEditPlayerClick(activePlayerModal);
                    }}
                    className="px-3 py-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 shadow-sm"
                    title="Chỉnh sửa thông tin & nhận định scout của cầu thủ này"
                  >
                    <Edit size={13} />
                    <span>Sửa hồ sơ & Scout</span>
                  </button>
                )}
                
                <button
                  onClick={() => setActivePlayerModal(null)}
                  className="p-1.5 text-[#64748B] hover:text-[#0F172A] rounded-md hover:bg-[#E8EEF5] transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Player Info Header */}
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-lg overflow-hidden bg-[#F1F4F8] border border-slate-200 shrink-0">
                <img
                  src={activePlayerModal.image}
                  alt={activePlayerModal.name}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/images/fm_training_wonderkids_1796295216696.jpg';
                  }}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-display font-bold text-2xl text-[#0F172A]">
                    {activePlayerModal.name}
                  </h3>
                  <span className="text-xs px-2 py-0.5 rounded bg-blue-50 border border-blue-200 text-[#1D4ED8] font-mono font-bold">
                    {activePlayerModal.position}
                  </span>
                  {activePlayerModal.secondaryPositions && activePlayerModal.secondaryPositions.length > 0 && (
                    <span className="text-[11px] text-[#64748B] font-mono">
                      ({activePlayerModal.secondaryPositions.join(', ')})
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#475569]">
                  {activePlayerModal.club} · {activePlayerModal.nationality} · {activePlayerModal.age} tuổi
                </p>
                <div className="flex items-center gap-3 text-xs pt-1 tabular-nums flex-wrap">
                  <span className="text-[#B45309] font-mono font-bold flex items-center gap-1">
                    <Star size={13} fill="currentColor" className="text-[#D97706]" /> PA: {activePlayerModal.pa}
                  </span>
                  <span className="text-[#475569] font-mono">CA: {activePlayerModal.ca}</span>
                  <span className="text-slate-300">|</span>
                  <span className="text-[#0F172A] font-medium">Giá: {activePlayerModal.value}</span>
                  <span className="text-slate-300">|</span>
                  <span className="text-[#475569]">Lương: {activePlayerModal.wage}</span>
                </div>
              </div>
            </div>

            {/* Attributes Matrix */}
            <div className="p-4 rounded-lg bg-[#F1F4F8] border border-slate-200 space-y-2.5">
              <h4 className="text-xs font-mono font-bold text-[#0F172A] uppercase tracking-wider flex items-center gap-1.5">
                <Zap size={14} className="text-[#2563EB]" /> Bộ chỉ số then chốt (FM Engine)
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs font-mono tabular-nums">
                {Object.entries(activePlayerModal.attributes).map(([attr, val]) => (
                  <div key={attr} className="bg-white p-2 rounded border border-slate-200 flex justify-between items-center">
                    <span className="text-[#64748B] text-[11px] capitalize">{attr}</span>
                    <strong className={`font-bold ${val >= 16 ? 'text-[#1D4ED8]' : val >= 14 ? 'text-[#B45309]' : 'text-[#0F172A]'}`}>
                      {val}
                    </strong>
                  </div>
                ))}
              </div>
            </div>

            {/* Scout Report Section */}
            <div className="p-4 rounded-lg bg-[#F1F4F8] border border-slate-200 space-y-3">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#1D4ED8] uppercase tracking-wider">
                  <TrendingUp size={14} /> Báo cáo Trinh sát (Scout Report)
                </div>
                <div className="text-[11px] text-[#475569]">
                  Sở trường: <strong className="text-[#0F172A]">{activePlayerModal.role}</strong> · Chân: <strong className="text-[#0F172A]">{activePlayerModal.foot}</strong>
                </div>
              </div>
              
              <p className="text-xs sm:text-sm text-[#334155] leading-relaxed bg-white p-3.5 rounded-lg border border-slate-200">
                {activePlayerModal.scoutReport}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
                <div>
                  <span className="text-[#1D4ED8] font-bold block mb-1.5">✓ Điểm mạnh</span>
                  <ul className="space-y-1 text-[#475569]">
                    {activePlayerModal.strengths.map((s, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]"></span> {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span className="text-rose-700 font-bold block mb-1.5">✗ Điểm cần lưu ý</span>
                  <ul className="space-y-1 text-[#475569]">
                    {activePlayerModal.weaknesses.map((w, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-600"></span> {w}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Modal Bottom Actions */}
            <div className="flex justify-between items-center pt-2 border-t border-slate-200">
              <div>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => handleDeletePlayer(activePlayerModal.id, activePlayerModal.name)}
                    className="px-3 py-1.5 rounded-lg text-rose-700 hover:text-white hover:bg-rose-600 text-xs font-semibold transition-colors flex items-center gap-1.5"
                  >
                    <Trash2 size={13} />
                    <span>Xóa cầu thủ này</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                {isAdmin && (
                  <button
                    onClick={() => handleEditPlayerClick(activePlayerModal)}
                    className="px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 shadow-sm"
                  >
                    <Edit size={14} />
                    <span>Sửa cầu thủ & Scout</span>
                  </button>
                )}
                <button
                  onClick={() => setActivePlayerModal(null)}
                  className="px-4 py-2 bg-[#F1F4F8] hover:bg-[#E8EEF5] text-[#0F172A] border border-slate-200 rounded-lg text-xs font-semibold transition-colors"
                >
                  Đóng hồ sơ
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
