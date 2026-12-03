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
import StarterPackModal from './components/modals/StarterPackModal';

const STARTER_PACK_STORAGE_KEY = 'fm_hub_starter_pack_v1';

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
  const [isStarterPackModalOpen, setIsStarterPackModalOpen] = useState(false);
  const [localStarterPackIds, setLocalStarterPackIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STARTER_PACK_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
      }
    } catch {
      // Ignore storage access errors
    }
    return [];
  });
  const [toastMessage, setToastMessage] = useState<{ text: string; subtext?: string; actionItem?: ResourceItem } | null>(null);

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
          const fetchedItems = snapshot.docs.map(d => {
            const raw = (d.data() || {}) as Record<string, unknown>;
            return {
              id: d.id,
              likes: 0,
              views: 0,
              title: '',
              author: 'FMVN Community',
              category: 'Mods',
              image: '',
              description: '',
              date: '',
              ...raw,
              tags: Array.isArray(raw.tags) ? raw.tags.filter((t): t is string => typeof t === 'string') : [],
            } as ResourceItem;
          });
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
  
  const effectiveStarterPackIds = useMemo(() => {
    const pinnedFromItems = items
      .filter(i => i.isStarterPack && i.id)
      .sort((a, b) => (a.starterOrder ?? 999) - (b.starterOrder ?? 999))
      .map(i => i.id!);
    if (pinnedFromItems.length > 0) return pinnedFromItems;
    const existingIds = new Set(items.map(i => i.id).filter(Boolean));
    return localStarterPackIds.filter(id => existingIds.has(id));
  }, [items, localStarterPackIds]);

  const handleSaveStarterPack = async (selectedIds: string[]) => {
    if (!isAdmin) return;
    setLocalStarterPackIds(selectedIds);
    try {
      localStorage.setItem(STARTER_PACK_STORAGE_KEY, JSON.stringify(selectedIds));
    } catch {
      // Ignore storage write errors
    }

    const changedItems = items.filter(item => {
      if (!item.id) return false;
      const idx = selectedIds.indexOf(item.id);
      const nextPinned = idx !== -1;
      const nextOrder = idx !== -1 ? idx : null;
      return Boolean(item.isStarterPack) !== nextPinned || (item.starterOrder ?? null) !== nextOrder;
    });

    setItems(prev => prev.map(item => {
      if (!item.id) return item;
      const idx = selectedIds.indexOf(item.id);
      return {
        ...item,
        isStarterPack: idx !== -1,
        starterOrder: idx !== -1 ? idx : null,
      };
    }));

    if (db && changedItems.length > 0) {
      const firestoreDb = db;
      await Promise.all(
        changedItems.map(item => {
          const idx = selectedIds.indexOf(item.id!);
          const docRef = checkIsSandbox()
            ? doc(firestoreDb, 'artifacts', appId, 'public', 'data', 'fm_resources_v1', item.id!)
            : doc(firestoreDb, 'fm_resources_v1', item.id!);
          return updateDoc(docRef, {
            isStarterPack: idx !== -1,
            starterOrder: idx !== -1 ? idx : null,
          }).catch(() => undefined);
        })
      );
    }

    setToastMessage({
      text: selectedIds.length > 0
        ? `Đã cập nhật Gói Mod Thiết Yếu (${selectedIds.length} mục)`
        : 'Đã khôi phục Gói Mod Thiết Yếu mặc định',
      subtext: 'Thay đổi đã được áp dụng ngay tại trang chủ',
    });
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

  // 4. Version counts calculation for the current category and search term
  const versionCounts = useMemo(() => {
    const counts: Record<GameVersion, number> = {
      'All': 0,
      'FM27': 0,
      'FM26': 0,
      'FM24': 0,
      'FM23': 0,
      'FM Cũ hơn': 0
    };

    items.forEach(item => {
      const safeTags = Array.isArray(item.tags) ? item.tags : [];
      const safeTitle = typeof item.title === 'string' ? item.title : '';
      const safeAuthor = typeof item.author === 'string' ? item.author : '';
      const matchesCategory = selectedCategory === 'All' 
        || selectedCategory === 'FM Version'
        || item.category === selectedCategory 
        || safeTags.includes(selectedCategory);
      const q = searchTerm.toLowerCase();
      const matchesSearch = !searchTerm || safeTitle.toLowerCase().includes(q) || safeAuthor.toLowerCase().includes(q);
      
      if (!matchesCategory || !matchesSearch) return;

      counts['All']++;

      const v = item.version;
      const titleAndTags = (safeTitle + ' ' + safeTags.join(' ')).toLowerCase();

      // Check FM27
      if (v === 'FM27' || titleAndTags.includes('fm27') || v === 'All' || !v) counts['FM27']++;
      // Check FM26
      if (v === 'FM26' || titleAndTags.includes('fm26') || v === 'All' || !v) counts['FM26']++;
      // Check FM24
      if (v === 'FM24' || titleAndTags.includes('fm24') || v === 'All' || !v) counts['FM24']++;
      // Check FM23
      if (v === 'FM23' || titleAndTags.includes('fm23') || v === 'All' || !v) counts['FM23']++;
      // Check FM Cũ hơn
      if (v === 'FM Cũ hơn' || /fm(22|21|20|19|18|17|cũ)/i.test(titleAndTags) || (v && v !== 'FM27' && v !== 'FM26' && v !== 'FM24' && v !== 'FM23' && v !== 'All')) {
        counts['FM Cũ hơn']++;
      }
    });

    return counts;
  }, [items, selectedCategory, searchTerm]);

  // 5. Filter Logic
  const filteredItems = items.filter(item => {
    const safeTags = Array.isArray(item.tags) ? item.tags : [];
    const safeTitle = typeof item.title === 'string' ? item.title : '';
    const safeAuthor = typeof item.author === 'string' ? item.author : '';
    const matchesCategory = selectedCategory === 'All' 
      || selectedCategory === 'FM Version'
      || item.category === selectedCategory 
      || safeTags.includes(selectedCategory);
    const q = searchTerm.toLowerCase();
    const matchesSearch = !searchTerm || safeTitle.toLowerCase().includes(q) || safeAuthor.toLowerCase().includes(q);
    const matchesVersion = (() => {
      if (filterVersion === 'All') return true;
      const v = item.version;
      const titleAndTags = (safeTitle + ' ' + safeTags.join(' ')).toLowerCase();

      if (filterVersion === 'FM Cũ hơn') {
        if (v === 'FM Cũ hơn') return true;
        if (/fm(22|21|20|19|18|17|cũ)/i.test(titleAndTags)) return true;
        if (v && v !== 'FM27' && v !== 'FM26' && v !== 'FM24' && v !== 'FM23' && v !== 'All') return true;
        return false;
      }

      if (v === filterVersion) return true;
      if (safeTags.some(t => typeof t === 'string' && t.toLowerCase() === filterVersion.toLowerCase())) return true;
      if (titleAndTags.includes(filterVersion.toLowerCase())) return true;
      if (!v || v === 'All') return true;
      return false;
    })();
    return matchesCategory && matchesSearch && matchesVersion;
  });

  return (
    <div className="min-h-screen bg-[#F1F4F8] font-sans text-[#0F172A] flex flex-col selection:bg-[#2563EB] selection:text-white">
      {/* Header */}
      <Header 
        selectedCategory={selectedCategory} 
        searchTerm={searchTerm} setSearchTerm={setSearchTerm}
        isAdmin={isAdmin || false} userEmail={user?.email || undefined}
        onLoginClick={() => setShowLogin(true)} onLogoutClick={handleLogout}
        onAddItemClick={() => { setEditingItem(null); setIsEditModalOpen(true); }}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
      />
      {permissionError && (
        <div className="bg-rose-50 border-b border-rose-200 p-3 text-rose-700 flex items-center justify-center gap-2 text-xs font-medium">
          <AlertTriangle className="text-rose-600 shrink-0" size={16} /> 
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
            <Hero
              items={items}
              onViewDetail={handleViewDetail}
              onDownload={(item) => setSafetyModalItem(item)}
              selectedCategory={selectedCategory}
              isAdmin={isAdmin || false}
              starterPackIds={effectiveStarterPackIds}
              onEditStarterPack={() => setIsStarterPackModalOpen(true)}
            />
            <main id="resource-list-section" className="flex-grow container mx-auto px-4 sm:px-6 pt-6 pb-14">
              
              {/* Nếu người dùng chọn tab "Database cầu thủ" */}
              {selectedCategory === 'Database cầu thủ' ? (
                <PlayerDatabaseView isAdmin={isAdmin || false} onLoginClick={() => setShowLogin(true)} />
              ) : (
                <>
                  {/* Version & Armory Filter Ribbon */}
                  <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 pb-5 border-b border-slate-200 gap-4">
                    <div>
                      <h2 className="text-2xl sm:text-3xl font-display font-extrabold uppercase tracking-tight text-[#0F172A]">
                        {selectedCategory === 'All' 
                          ? 'Thư viện Tài nguyên Football Manager' 
                          : selectedCategory === 'FM Version'
                            ? 'Tài nguyên theo phiên bản Football Manager'
                            : selectedCategory === 'Bài viết'
                              ? 'Bài viết & Phân tích chuyên sâu'
                              : selectedCategory === 'Guide'
                                ? 'Cẩm nang & Guide Huấn luyện'
                                : `Chuyên mục ${selectedCategory}`}
                      </h2>
                      <p className="text-xs text-slate-600 mt-1">
                        {selectedCategory === 'FM Version'
                          ? 'Lọc tài nguyên, mod đồ họa, tactics và việt hóa theo từng phiên bản FM'
                          : selectedCategory === 'Bài viết'
                            ? 'Tin tức game, phân tích chuyển nhượng, match engine và đánh giá Wonderkids'
                            : selectedCategory === 'Guide'
                              ? 'Hướng dẫn chiến thuật, đào tạo trẻ và kinh nghiệm cầm quân thực chiến'
                              : selectedCategory === 'All'
                                ? 'Chọn phiên bản FM bạn đang chơi để lọc nhanh gói mod tương thích'
                                : `Kho tài nguyên ${selectedCategory} được kiểm duyệt an toàn kèm hướng dẫn`}
                      </p>
                    </div>

                    {/* Version Segmented Filter */}
                    <div className="flex items-center gap-1.5 flex-wrap bg-[#FAFBFC] p-1 rounded-md border border-slate-200 shadow-sm">
                      <span className="text-[11px] text-slate-500 font-mono uppercase px-2">Phiên bản:</span>
                      {GAME_VERSIONS.map(ver => {
                        const isSelected = filterVersion === ver;
                        const count = versionCounts[ver] || 0;

                        return (
                          <button 
                            key={ver} 
                            type="button"
                            onClick={() => setFilterVersion(ver)} 
                            className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                              isSelected 
                                ? 'bg-[#2563EB] text-white font-bold'
                                : 'text-slate-600 hover:text-[#0F172A] hover:bg-slate-100'
                            }`}
                          >
                            <span>{ver === 'All' ? 'Tất cả' : ver === 'FM Cũ hơn' ? 'Cũ hơn' : ver}</span>
                            <span className={`text-[10px] font-mono tabular-nums ${
                              isSelected ? 'text-white/85' : 'text-slate-400'
                            }`}>
                              {count}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <ResourceList 
                    isLoading={isLoading} 
                    items={filteredItems} 
                    isAdmin={isAdmin || false}
                    selectedCategory={selectedCategory}
                    onEdit={(item) => { setEditingItem(item); setIsEditModalOpen(true); }}
                    onDuplicate={handleDuplicateItem}
                    onDelete={handleDeleteItem} 
                    onViewDetail={handleViewDetail}
                    onLike={handleLikeItem}
                    onDonate={(item) => setDonateItem(item)}
                    onDownload={(item) => setSafetyModalItem(item)}
                    onAddNew={() => { setEditingItem(null); setIsEditModalOpen(true); }}
                    filterVersion={filterVersion}
                    onResetVersion={() => setFilterVersion('All')}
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
      <StarterPackModal
        isOpen={isStarterPackModalOpen}
        onClose={() => setIsStarterPackModalOpen(false)}
        items={items}
        currentIds={effectiveStarterPackIds}
        onSave={handleSaveStarterPack}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#FAFBFC] text-[#0F172A] px-4 py-3 rounded-md border border-[#2563EB]/40 shadow-xl">
          <div className="w-8 h-8 rounded bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0">
            <CheckCircle2 size={18} />
          </div>
          <div className="text-xs">
            <p className="font-semibold text-[#0F172A] line-clamp-1">{toastMessage.text}</p>
            <p className="text-[11px] text-slate-500">{toastMessage.subtext || 'Bản sao đã được tạo với lượt xem & yêu thích đặt lại 0'}</p>
          </div>
          {toastMessage.actionItem && (
            <button
              type="button"
              onClick={() => {
                setEditingItem(toastMessage.actionItem!);
                setIsEditModalOpen(true);
                setToastMessage(null);
              }}
              className="ml-2 text-xs font-bold text-white bg-[#2563EB] hover:bg-[#1D4ED8] px-3 py-1.5 rounded transition-colors whitespace-nowrap"
            >
              Sửa ngay
            </button>
          )}
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            className="text-slate-400 hover:text-[#0F172A] p-1 ml-1"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}