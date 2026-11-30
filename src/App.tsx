import { useState, useEffect, useMemo } from 'react';
import { addDoc, updateDoc, deleteDoc, doc, onSnapshot, serverTimestamp, increment } from 'firebase/firestore';
import { type User, signInAnonymously, onAuthStateChanged, signInWithCustomToken, signOut } from 'firebase/auth';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useLocation, Routes, Route, useNavigate } from 'react-router-dom';

import { auth, db, getCollectionRef, checkIsSandbox, appId } from './firebase';
import { CATEGORIES, GAME_VERSIONS, ADMIN_EMAIL, toSlug, type ResourceItem, type Category, type GameVersion } from './types';
import { DEFAULT_RESOURCES } from './defaultData';
import Header from './components/Header';
import Hero from './components/Hero';
import Footer from './components/Footer';
import ResourceList from './components/ResourceList';
import AdminModal from './components/modals/AdminModal';
import LoginModal from './components/modals/LoginModal';
import DownloadSafetyModal from './components/modals/DownloadSafetyModal';
import PolicyModal from './components/modals/PolicyModal';
import DonateModal from './components/modals/DonateModal';
import CommandPalette from './components/CommandPalette';
import ViewItem from './pages/ViewItem';
import PlayerDatabaseView from './components/PlayerDatabaseView';

export default function App() {
  // State quản lý dữ liệu danh sách
  const [items, setItems] = useState<ResourceItem[]>(DEFAULT_RESOURCES);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [permissionError, setPermissionError] = useState(false);

  // Routing State
  const location = useLocation();
  const navigate = useNavigate(); // Dùng để chuyển trang
  const [filterVersion, setFilterVersion] = useState<GameVersion>('All');

  // Modal States
  const [showLogin, setShowLogin] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ResourceItem | null>(null);
  const [safetyModalItem, setSafetyModalItem] = useState<ResourceItem | null>(null);
  const [showPolicyModal, setShowPolicyModal] = useState(false);
  const [donateItem, setDonateItem] = useState<ResourceItem | null>(null);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<{ text: string; actionItem?: ResourceItem } | null>(null);

  // Auto-dismiss toast
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  // Global Ctrl+K / Cmd+K listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const isAdmin = user && !user.isAnonymous && user.email === ADMIN_EMAIL;

  // 1. Derive Category from URL
  const selectedCategory: Category = useMemo(() => {
    if (location.pathname.startsWith('/item/')) return 'All';
    const currentSlug = location.pathname.substring(1);
    if (!currentSlug) return 'All';
    return CATEGORIES.find(c => toSlug(c) === currentSlug) || 'All';
  }, [location.pathname]);

  // 2. Auth & Data Logic
  useEffect(() => {
    if (!auth) {
      queueMicrotask(() => setIsAuthReady(true));
      return;
    }
    const firebaseAuth = auth;
    const init = async () => {
      try {
        const globalToken = (window as unknown as Record<string, unknown>)['__initial_auth_token'] as string | undefined;
        if (globalToken) {
          await signInWithCustomToken(firebaseAuth, globalToken);
        } else {
          await signInAnonymously(firebaseAuth);
        }
      } catch (e) {
        console.error("Auth init notice:", e);
        // Ensure auth ready flag is set even if anonymous sign in is not configured
        setIsAuthReady(true);
      }
    };
    init();
    return onAuthStateChanged(firebaseAuth, (u) => { 
      setUser(u); 
      setIsAuthReady(true); 
    });
  }, []);

  useEffect(() => {
    if (!isAuthReady) return;
    const colRef = getCollectionRef();
    if (!colRef) {
      queueMicrotask(() => {
        setIsLoading(false);
        setItems(prev => prev.length === 0 ? DEFAULT_RESOURCES : prev);
      });
      return;
    }
    try {
      const unsubscribe = onSnapshot(colRef, (snapshot) => {
        setPermissionError(false);
        setIsLoading(false);
        if (!snapshot.empty) {
          const fetchedItems = snapshot.docs.map(doc => ({ id: doc.id, likes: 0, ...doc.data() } as ResourceItem));
          // Sắp xếp mới nhất lên đầu
          fetchedItems.sort((a, b) => {
             const getTime = (item: ResourceItem): number => {
               if (item.createdAt && typeof item.createdAt === 'object' && 'seconds' in item.createdAt && typeof (item.createdAt as { seconds: number }).seconds === 'number') {
                 return (item.createdAt as { seconds: number }).seconds * 1000;
               }
               if (item.date) return new Date(item.date).getTime();
               return 0;
             };
             return getTime(b) - getTime(a);
          });
          setItems(fetchedItems);
        } else {
          // Fallback default sample items if database is clean
          setItems(DEFAULT_RESOURCES);
        }
      }, (error) => {
        setIsLoading(false);
        if (error.code === 'permission-denied') setPermissionError(true);
        setItems(prev => prev.length === 0 ? DEFAULT_RESOURCES : prev);
      });
      return () => unsubscribe();
    } catch (e) {
      console.warn("Firestore listener fallback:", e);
      queueMicrotask(() => {
        setIsLoading(false);
        setItems(prev => prev.length === 0 ? DEFAULT_RESOURCES : prev);
      });
    }
  }, [isAuthReady]);
  const handleLogout = async () => {
    if (!auth) return;
    await signOut(auth);
    await signInAnonymously(auth);
  };
  
  const handleSaveItem = async (data: ResourceItem) => {
    if (!user || !db) return;
    try {
      if (editingItem && editingItem.id) {
        const docRef = checkIsSandbox() ? doc(db, 'artifacts', appId, 'public', 'data', 'fm_resources_v1', editingItem.id) : doc(db, 'fm_resources_v1', editingItem.id);
        const updateData = { ...data };
        delete updateData.id;
        await updateDoc(docRef, updateData);
      } else {
        const colRef = getCollectionRef();
        if (colRef) {
          await addDoc(colRef, { ...data, createdAt: serverTimestamp() });
        }
      }
      setIsEditModalOpen(false); setEditingItem(null);
    } catch (error: unknown) { alert(error instanceof Error ? error.message : String(error)); }
  };

  const handleDuplicateItem = async (item: ResourceItem) => {
    if (!isAdmin) return;
    try {
      const copyTitle = item.title.includes('(Bản sao)')
        ? `${item.title} (Copy)`
        : `${item.title} (Bản sao)`;

      const newResourceData: Omit<ResourceItem, 'id'> = {
        ...item,
        title: copyTitle,
        views: 0,
        likes: 0,
        date: new Date().toISOString().split('T')[0],
      };
      delete (newResourceData as Record<string, unknown>).id;

      let newId = `dup-${Date.now()}`;
      try {
        const colRef = getCollectionRef();
        if (colRef) {
          const docRef = await addDoc(colRef, {
            ...newResourceData,
            createdAt: serverTimestamp()
          });
          if (docRef?.id) newId = docRef.id;
        }
      } catch (firestoreErr) {
        console.warn("Firestore duplicate fallback to local:", firestoreErr);
      }

      const newCreatedItem: ResourceItem = {
        ...newResourceData,
        id: newId,
      };

      setItems(prev => [newCreatedItem, ...prev.filter(i => i.id !== newCreatedItem.id)]);
      setToastMessage({
        text: `Đã nhân đôi: "${copyTitle}"`,
        actionItem: newCreatedItem,
      });
    } catch (error: unknown) {
      console.error("Lỗi nhân đôi:", error);
      alert(error instanceof Error ? error.message : String(error));
    }
  };

  const handleDeleteItem = async (id: string) => {
     if(!confirm("Xác nhận xóa nội dung này?")) return;
     try {
       if (db) {
         const docRef = checkIsSandbox() ? doc(db, 'artifacts', appId, 'public', 'data', 'fm_resources_v1', id) : doc(db, 'fm_resources_v1', id);
         await deleteDoc(docRef);
       }
       setItems(prev => prev.filter(item => item.id !== id));
     } catch (e) {
       console.error("Xóa thất bại:", e);
       // Hỗ trợ xóa khỏi state nếu là mock data
       setItems(prev => prev.filter(item => item.id !== id));
     }
  };
  
  const handleLikeItem = async (item: ResourceItem) => {
    if (!item.id) return;
    if (!db) {
      setItems(prev => prev.map(i => i.id === item.id ? { ...i, likes: (i.likes || 0) + 1 } : i));
      return;
    }
    try {
      const docRef = checkIsSandbox() ? doc(db, 'artifacts', appId, 'public', 'data', 'fm_resources_v1', item.id) : doc(db, 'fm_resources_v1', item.id);
      await updateDoc(docRef, { likes: increment(1) });
    } catch {
      // Optimistic update
      setItems(prev => prev.map(i => i.id === item.id ? { ...i, likes: (i.likes || 0) + 1 } : i));
    }
  };

  // --- HÀM QUAN TRỌNG: CHUYỂN HƯỚNG SANG TRANG CHI TIẾT ---
  const handleViewDetail = (item: ResourceItem) => {
    if (item.id) {
       // Tăng view ở background
       if (db) {
         const docRef = checkIsSandbox() ? doc(db, 'artifacts', appId, 'public', 'data', 'fm_resources_v1', item.id) : doc(db, 'fm_resources_v1', item.id);
         updateDoc(docRef, { views: increment(1) }).catch(() => {
           // Optimistic
           setItems(prev => prev.map(i => i.id === item.id ? { ...i, views: (i.views || 0) + 1 } : i));
         });
       } else {
         setItems(prev => prev.map(i => i.id === item.id ? { ...i, views: (i.views || 0) + 1 } : i));
       }
       
       // Chuyển hướng URL
       navigate(`/item/${item.id}`);
    }
  };

  // 4. Filter Logic
  const filteredItems = items.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory || (item.tags && item.tags.includes(selectedCategory));
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || item.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesVersion = (() => {
      if (filterVersion === 'All') return true;
      const v = item.version;
      if (!v || v === 'All') return true;
      if (filterVersion === 'FM Cũ hơn') {
        return v === 'FM Cũ hơn' || (v !== 'FM27' && v !== 'FM26' && v !== 'FM24' && v !== 'FM23');
      }
      return v === filterVersion || (item.tags && item.tags.some(t => t.toLowerCase() === filterVersion.toLowerCase()));
    })();
    return matchesCategory && matchesSearch && matchesVersion;
  });

  return (
    <div className="min-h-screen bg-[#0d071d] font-sans text-slate-100 flex flex-col selection:bg-violet-600 selection:text-white relative">
      {/* High-Performance Fixed Background Layer */}
      <div className="stadium-bg" aria-hidden="true" />

      {/* Header luôn hiển thị */}
      <Header 
        selectedCategory={selectedCategory} 
        searchTerm={searchTerm} setSearchTerm={setSearchTerm}
        isAdmin={isAdmin || false} userEmail={user?.email || undefined}
        onLoginClick={() => setShowLogin(true)} onLogoutClick={handleLogout}
        onAddItemClick={() => { setEditingItem(null); setIsEditModalOpen(true); }}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
      />
      {permissionError && (
        <div className="bg-rose-500/10 border-b border-rose-500/30 p-3 text-rose-300 flex items-center justify-center gap-2 text-xs font-medium">
          <AlertTriangle className="text-rose-400 shrink-0" size={16} /> 
          <span>Không thể kết nối với Firestore. Vui lòng kiểm tra quyền truy cập hoặc kết nối mạng.</span>
        </div>
      )}

      <Routes>
        {/* Route 1: Trang Chi tiết Item */}
        <Route 
          path="/item/:id" 
          element={
            <ViewItem 
              isAdmin={isAdmin || false} 
              onDuplicate={handleDuplicateItem}
              onEdit={(item) => {
                setEditingItem(item);
                setIsEditModalOpen(true);
              }}
            />
          } 
        />

        {/* Route 2: Trang Chủ (Mặc định) - Hiển thị danh sách */}
        <Route path="/*" element={
          <>
            <Hero items={items} onViewDetail={handleViewDetail} selectedCategory={selectedCategory} />
            <main id="resource-list-section" className="flex-grow container mx-auto px-4 py-8 md:py-12">
              
              {/* Nếu người dùng chọn tab "Database cầu thủ" */}
              {selectedCategory === 'Database cầu thủ' ? (
                <PlayerDatabaseView isAdmin={isAdmin || false} onLoginClick={() => setShowLogin(true)} />
              ) : (
                <>
                  {/* Filter & Section Bar (Khôi phục hiển thị ban đầu) */}
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 pb-5 border-b border-violet-500/20 gap-4">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="w-2 h-8 bg-gradient-to-b from-violet-500 via-purple-500 to-cyan-400 rounded-full block shadow-[0_0_12px_rgba(139,92,246,0.6)]"></span>
                        <div>
                          <h3 className="text-2xl sm:text-3xl font-black text-white font-display tracking-tight flex items-center gap-2">
                            {selectedCategory === 'All' 
                              ? 'Tất cả tài nguyên & Bài viết' 
                              : selectedCategory === 'Bài viết'
                                ? 'Bài viết & Tin tức Football Manager'
                                : selectedCategory === 'Guide'
                                  ? 'Guide của tôi & Cẩm nang chơi FM'
                                  : selectedCategory}
                          </h3>
                          <p className="text-xs text-slate-400 mt-1">
                            {selectedCategory === 'Bài viết'
                              ? 'Tin tức game, phân tích chuyển nhượng, match engine, đánh giá Wonderkids và cập nhật mới'
                              : selectedCategory === 'Guide'
                                ? 'Cẩm nang hướng dẫn chiến thuật, mẹo đào tạo trẻ và kinh nghiệm chơi FM đỉnh cao'
                                : selectedCategory === 'All'
                                  ? 'Khám phá bài viết, cẩm nang guide, mod đồ họa và tactics mới nhất từ cộng đồng'
                                  : `Kho tài nguyên ${selectedCategory} cho Football Manager`}
                          </p>
                        </div>
                      </div>

                      {/* Version Pill Filter */}
                      <div className="flex items-center gap-2 mt-4 flex-wrap">
                        <span className="text-xs text-violet-300/70 uppercase font-bold tracking-wider mr-1">Phiên bản:</span>
                        {GAME_VERSIONS.map(ver => {
                          const isSelected = filterVersion === ver;
                          const isFm27 = ver === 'FM27';
                          const isFm26 = ver === 'FM26';
                          return (
                            <button 
                              key={ver} 
                              onClick={() => setFilterVersion(ver)} 
                              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                                isSelected 
                                  ? isFm27
                                    ? 'bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-500 text-white shadow-md shadow-emerald-600/30 border border-emerald-400'
                                    : isFm26
                                      ? 'bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-500 text-white shadow-md shadow-violet-600/30 border border-violet-400'
                                      : 'bg-violet-600 text-white shadow-md shadow-violet-600/30 border border-violet-400'
                                  : isFm27
                                    ? 'bg-[#122327] text-emerald-300 border border-emerald-500/30 hover:bg-emerald-950/60 hover:text-white'
                                    : 'bg-[#1c1439] text-slate-300 border border-violet-500/20 hover:bg-violet-900/30 hover:text-white'
                              }`}
                            >
                              {isFm27 && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>}
                              {isFm26 && <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse"></span>}
                              {ver === 'All' ? 'TẤT CẢ' : ver === 'FM Cũ hơn' ? 'CŨ HƠN (<=FM22)' : ver}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Counter Tag */}
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-violet-300 bg-[#1e153c] px-3.5 py-1.5 rounded-xl border border-violet-500/25 shadow-sm font-display">
                        {isLoading ? 'Đang tải...' : `${filteredItems.length} mục`}
                      </span>
                    </div>
                  </div>

                  <ResourceList 
                    isLoading={isLoading} 
                    items={filteredItems} 
                    isAdmin={isAdmin || false}
                    onEdit={(item) => { setEditingItem(item); setIsEditModalOpen(true); }}
                    onDuplicate={handleDuplicateItem}
                    onDelete={handleDeleteItem} 
                    onViewDetail={handleViewDetail}
                    onLike={handleLikeItem}
                    onDonate={(item) => setDonateItem(item)}
                    onDownload={(item) => setSafetyModalItem(item)}
                    onAddNew={() => { setEditingItem(null); setIsEditModalOpen(true); }}
                  />
                </>
              )}
            </main>
          </>
        } />
      </Routes>

      <Footer onOpenPolicy={() => setShowPolicyModal(true)} />
      {showLogin && <LoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} auth={auth} adminEmail={ADMIN_EMAIL} />}
      <AdminModal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} initialData={editingItem} onSave={handleSaveItem} onDuplicate={handleDuplicateItem} />
      <DownloadSafetyModal isOpen={!!safetyModalItem} onClose={() => setSafetyModalItem(null)} item={safetyModalItem} />
      <PolicyModal isOpen={showPolicyModal} onClose={() => setShowPolicyModal(false)} />
      <DonateModal 
        isOpen={!!donateItem} 
        onClose={() => setDonateItem(null)} 
        item={donateItem} 
        isAdmin={isAdmin || false}
        onEdit={(item) => {
          setEditingItem(item);
          setIsEditModalOpen(true);
        }}
      />
      <CommandPalette 
        isOpen={isCommandPaletteOpen} 
        onClose={() => setIsCommandPaletteOpen(false)} 
        items={items}
        onSelectItem={handleViewDetail}
        onSelectCategory={(cat) => navigate(cat === 'All' ? '/' : `/${toSlug(cat as Category)}`)}
        onSelectVersion={(v) => setFilterVersion(v)}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#1e143b] text-white px-4 py-3 rounded-2xl border border-cyan-400/40 shadow-2xl shadow-cyan-950/60 backdrop-blur-xl">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center shrink-0 border border-cyan-500/30">
            <CheckCircle2 size={18} />
          </div>
          <div className="text-xs">
            <p className="font-bold text-white line-clamp-1">{toastMessage.text}</p>
            <p className="text-[11px] text-cyan-200/70">Bản sao đã được tạo với lượt xem & yêu thích đặt lại 0</p>
          </div>
          {toastMessage.actionItem && (
            <button
              onClick={() => {
                setEditingItem(toastMessage.actionItem!);
                setIsEditModalOpen(true);
                setToastMessage(null);
              }}
              className="ml-2 text-xs font-bold text-cyan-300 hover:text-white bg-cyan-950/80 hover:bg-cyan-900 px-3 py-1.5 rounded-lg border border-cyan-500/30 transition-colors whitespace-nowrap"
            >
              Sửa ngay
            </button>
          )}
          <button
            onClick={() => setToastMessage(null)}
            className="text-slate-400 hover:text-white p-1 rounded-lg ml-1"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}